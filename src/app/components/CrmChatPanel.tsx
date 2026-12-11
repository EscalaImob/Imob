import { useRef, useState, type FormEvent } from "react";
import { channelLabels, conversationError, ConversationDetail, ErrorText, participant, useRead, type ChatAttempts } from "../pages/ConversationsPage";
import { linkConversation, listConversations, listWhatsappTemplates, startWhatsappConversation, whatsappNumbers, type Thread, type WhatsappTemplate } from "../../services/conversationsApi";
import "../pages/meta.css";

// Omnichannel chat inside a CRM record (lead modal or opportunity page).
// Reuses the Conversations chat and the Meta channels already connected in Marketing → Integração Meta.
export interface CrmChatTarget { kind: "lead" | "opportunity"; id: string; name: string; phone: string | null }
interface Props {
  organizationId: string; membershipId: string;
  canSend: boolean; // crm.leads.manage (any scope): reply, claim, link, start
  canAssign: boolean; // crm.leads.manage at organization scope
  target: CrmChatTarget;
}
type Mode = "chat" | "link" | "template";

export function CrmChatPanel(props: Props) {
  // Remount on tenant/actor/record change: no history or drafts leak between records.
  return <CrmChat key={`${props.organizationId}:${props.membershipId}:${props.target.kind}:${props.target.id}:${props.canSend}:${props.canAssign}`} {...props} />;
}

function CrmChat({ organizationId: org, membershipId, canSend, canAssign, target }: Props) {
  const [revision, setRevision] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("chat");
  const [notice, setNotice] = useState("");
  const [, setBusy] = useState(false);
  const attempts = useRef<ChatAttempts>(new Map());
  const filter = target.kind === "lead" ? { leadId: target.id } : { opportunityId: target.id };
  const list = useRead(`crm:${target.kind}:${target.id}:${revision}`, true, signal => listConversations(org, { ...filter, pageSize: 20 }, signal));
  const threads = list?.state === "ready" ? list.value.items : [];
  const selected = threads.find(t => t.id === selectedId) ?? threads[0];
  const phone = whatsappNumbers(target.phone)[0];
  function refresh(message = "") { setNotice(message); setRevision(r => r + 1); }
  function done(threadId: string, message: string) { setSelectedId(threadId); setMode("chat"); refresh(message); }

  const actions = canSend && <div className="crm-chat-toolbar">
    <button type="button" aria-pressed={mode === "link"} onClick={() => setMode(mode === "link" ? "chat" : "link")}>Vincular conversa</button>
    <button type="button" aria-pressed={mode === "template"} disabled={!phone} title={phone ? undefined : "Cadastre um telefone válido para chamar no WhatsApp"} onClick={() => setMode(mode === "template" ? "chat" : "template")}>Chamar no WhatsApp</button>
  </div>;

  return <section className="meta-module meta-chat-module crm-chat" aria-label="Conversas">
    <header className="crm-chat-header"><div><h2>Conversas</h2><p className="meta-muted">WhatsApp, Instagram Direct e Messenger</p></div>{actions}</header>
    {notice && <p role="status" className="crm-chat-notice">{notice}</p>}
    {mode === "link" && <ConversationLinker org={org} target={target} onCancel={() => setMode("chat")} onLinked={id => done(id, "Conversa vinculada.")} />}
    {mode === "template" && phone && <TemplateStarter org={org} target={target} phone={phone} onCancel={() => setMode("chat")} onStarted={id => done(id, "Mensagem enviada pelo WhatsApp. A resposta do cliente aparecerá aqui.")} />}
    {mode === "chat" && <>
      {list?.state === "loading" && <div className="meta-conversation-empty" role="status">Carregando conversas…</div>}
      {list?.state === "error" && <div className="crm-chat-state"><ErrorText message={list.message} /><button type="button" onClick={() => refresh()}>Tentar novamente</button></div>}
      {list?.state === "ready" && threads.length === 0 && <div className="meta-conversation-empty crm-chat-empty">
        <strong>Nenhuma conversa com {target.name} ainda.</strong>
        <span>Conversas de WhatsApp com o mesmo telefone são ligadas automaticamente. Instagram e Messenger podem ser vinculados em "Vincular conversa".</span>
        {canSend && phone && <button type="button" className="app-primary-button" onClick={() => setMode("template")}>Chamar no WhatsApp</button>}
      </div>}
      {threads.length > 1 && <div className="crm-chat-tabs" role="tablist" aria-label="Conversas do registro">{threads.map(t => <button type="button" role="tab" key={t.id} aria-selected={t.id === selected?.id} onClick={() => setSelectedId(t.id)}><span className={`crm-channel crm-channel--${t.channel}`}>{channelLabels[t.channel]}</span><small>{participant(t)}</small></button>)}</div>}
      {selected && <ConversationDetail key={`${selected.id}:${revision}`} organizationId={org} membershipId={membershipId} canSend={canSend} canAssign={canAssign}
        canReadMembers={false} canReadMeta={false} canReadContact={false} canReadOpportunity={false} canReadProperty={false}
        thread={selected} members={[]} memberName={id => id === null ? "Sem responsável" : id === membershipId ? "Você" : "Outro responsável"} connectionBlocked={false}
        attempts={attempts.current} setBusy={setBusy} onChanged={() => refresh("Atendimento atualizado.")} onRefresh={() => refresh()} onUnavailable={message => { setSelectedId(null); refresh(message); }}
        embedded={{ onTemplate: canSend && phone && selected.channel === "whatsapp" ? () => setMode("template") : undefined, actions: canSend && <UnlinkButton org={org} thread={selected} onDone={() => { setSelectedId(null); refresh("Conversa desvinculada."); }} /> }} />}
    </>}
  </section>;
}

function UnlinkButton({ org, thread, onDone }: { org: string; thread: Thread; onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function unlink() {
    if (busy || !globalThis.confirm("Desvincular esta conversa deste registro? Ela continua disponível em Conversas.")) return;
    setBusy(true); setError(null);
    try { await linkConversation(org, thread.id, { leadId: null, opportunityId: null }); onDone(); }
    catch (e) { setError(conversationError(e)); setBusy(false); }
  }
  return <>{error && <ErrorText message={error} />}<button type="button" disabled={busy} onClick={() => void unlink()}>Desvincular</button></>;
}

// Pick an existing conversation: WhatsApp numbers matching the lead first, then any unlinked conversation.
function ConversationLinker({ org, target, onCancel, onLinked }: { org: string; target: CrmChatTarget; onCancel: () => void; onLinked: (threadId: string) => void }) {
  const [page, setPage] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const suggested = useRead(`suggested:${target.id}`, target.kind === "lead", signal => listConversations(org, { suggestedForLeadId: target.id, pageSize: 10 }, signal));
  const unlinked = useRead(`unlinked:${page}`, true, signal => listConversations(org, { unlinked: true, page, pageSize: 10 }, signal));
  async function link(thread: Thread) {
    if (busy) return;
    setBusy(true); setError(null);
    try { await linkConversation(org, thread.id, target.kind === "lead" ? { leadId: target.id, opportunityId: null } : { leadId: null, opportunityId: target.id }); onLinked(thread.id); }
    catch (e) { setError(conversationError(e)); setBusy(false); }
  }
  const row = (t: Thread, hint?: string) => <li key={t.id}><span><span className={`crm-channel crm-channel--${t.channel}`}>{channelLabels[t.channel]}</span> <strong>{participant(t)}</strong><small>{hint ?? (t.lastMessageAt ? `Última mensagem ${new Date(t.lastMessageAt).toLocaleString("pt-BR")}` : "Sem mensagens")}</small></span><button type="button" disabled={busy} onClick={() => void link(t)}>Vincular</button></li>;
  const suggestions = suggested?.state === "ready" ? suggested.value.items : [];
  return <div className="crm-chat-pane">
    <div className="crm-chat-pane__head"><h3>Vincular conversa a {target.name}</h3><button type="button" onClick={onCancel}>Voltar ao chat</button></div>
    {error && <ErrorText message={error} />}
    {suggestions.length > 0 && <><p className="meta-muted">Mesmo telefone no WhatsApp</p><ul className="crm-pick-list">{suggestions.map(t => row(t, "Número igual ao telefone do lead"))}</ul></>}
    <p className="meta-muted">Conversas ainda sem vínculo</p>
    {unlinked?.state === "loading" && <p role="status">Carregando conversas…</p>}
    {unlinked?.state === "error" && <ErrorText message={unlinked.message} />}
    {unlinked?.state === "ready" && (unlinked.value.items.length === 0 ? <p className="meta-conversation-empty">Nenhuma conversa sem vínculo no seu escopo.</p> : <>
      <ul className="crm-pick-list">{unlinked.value.items.map(t => row(t))}</ul>
      <div className="meta-chat-pagination"><button type="button" disabled={busy || page <= 1} onClick={() => setPage(p => p - 1)}>Anterior</button><span>Página {unlinked.value.page} de {Math.max(1, unlinked.value.totalPages)}</span><button type="button" disabled={busy || page >= unlinked.value.totalPages} onClick={() => setPage(p => p + 1)}>Próxima</button></div>
    </>)}
  </div>;
}

// Business-initiated WhatsApp message: Meta only allows approved templates outside the 24h window.
function TemplateStarter({ org, target, phone, onCancel, onStarted }: { org: string; target: CrmChatTarget; phone: string; onCancel: () => void; onStarted: (threadId: string) => void }) {
  const templates = useRead(`templates:${org}`, true, signal => listWhatsappTemplates(org, signal));
  const [choice, setChoice] = useState("");
  const [params, setParams] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const key = useRef<{ fingerprint: string; value: string } | null>(null);
  const list = templates?.state === "ready" ? templates.value : [];
  const template = list.find(t => `${t.name}:${t.language}` === choice);
  function pick(value: string) {
    setChoice(value); setError(null);
    const t = list.find(item => `${item.name}:${item.language}` === value);
    // First parameter usually greets the person: prefill with the first name.
    setParams(t ? Array.from({ length: t.parameterCount }, (_, i) => i === 0 ? target.name.trim().split(/\s+/u)[0] ?? "" : "") : []);
  }
  const valid = !!template && params.length === template.parameterCount && params.every(p => p.trim() && p.length <= 500 && !/[\n\r\t]| {5,}/u.test(p));
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!template || !valid || busy) return;
    const fingerprint = JSON.stringify([template.name, template.language, params]);
    // Same key for a retry of the same message: the server never sends it twice.
    if (key.current?.fingerprint !== fingerprint) key.current = { fingerprint, value: globalThis.crypto.randomUUID() };
    setBusy(true); setError(null);
    try {
      const result = await startWhatsappConversation(org, { target: target.kind === "lead" ? { leadId: target.id } : { opportunityId: target.id }, templateName: template.name, language: template.language, parameters: params.map(p => p.trim()), idempotencyKey: key.current.value });
      if (result.message.status === "failed") { setError("A Meta recusou o envio. Confira o modelo e o número."); setBusy(false); return; }
      onStarted(result.threadId);
    } catch (e) { setError(conversationError(e)); setBusy(false); }
  }
  return <form className="crm-chat-pane" onSubmit={submit}>
    <div className="crm-chat-pane__head"><h3>Chamar {target.name} no WhatsApp</h3><button type="button" onClick={onCancel} disabled={busy}>Voltar ao chat</button></div>
    <p className="meta-muted">Para iniciar uma conversa, a Meta exige um modelo de mensagem aprovado. Depois que o cliente responder, a conversa segue livre por 24 horas. Envio para +{phone}.</p>
    {templates?.state === "loading" && <p role="status">Carregando modelos aprovados…</p>}
    {templates?.state === "error" && <ErrorText message={templates.message} />}
    {templates?.state === "ready" && list.length === 0 && <p className="meta-conversation-empty">Nenhum modelo aprovado disponível. Crie e aprove um modelo no Gerenciador do WhatsApp da Meta (somente texto, com variáveis no corpo).</p>}
    {list.length > 0 && <label className="crm-field">Modelo<select value={choice} disabled={busy} onChange={e => pick(e.target.value)}><option value="">Selecione um modelo</option>{list.map(t => <option key={`${t.name}:${t.language}`} value={`${t.name}:${t.language}`}>{t.name} · {t.language}{t.category === "MARKETING" ? " · marketing" : ""}</option>)}</select></label>}
    {template && <>
      {params.map((value, i) => <label key={i} className="crm-field">{`Variável {{${i + 1}}}`}<input value={value} maxLength={500} disabled={busy} onChange={e => setParams(current => current.map((p, j) => j === i ? e.target.value : p))} /></label>)}
      <div className="crm-template-preview" aria-label="Pré-visualização"><TemplatePreview template={template} params={params} /></div>
    </>}
    {error && <ErrorText message={error} />}
    <div className="crm-chat-pane__foot"><button type="submit" className="app-primary-button" disabled={!valid || busy}>{busy ? "Enviando…" : "Enviar pelo WhatsApp"}</button></div>
  </form>;
}

function TemplatePreview({ template, params }: { template: WhatsappTemplate; params: string[] }) {
  const body = template.body.replace(/\{\{\s*(\d+)\s*\}\}/gu, (_, n: string) => params[Number(n) - 1]?.trim() || `{{${n}}}`);
  return <>{template.header && <strong>{template.header}</strong>}<p>{body}</p>{template.footer && <small>{template.footer}</small>}</>;
}
