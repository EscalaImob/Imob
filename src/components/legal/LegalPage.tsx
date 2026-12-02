import brandLogo from "../../assets/brand/escala-imob-white.png";
import { LegalContent, legalDocuments, dataDeletionPath, WHATSAPP_DISPLAY, PRIVACY_EMAIL, LEGAL_UPDATED, COMPANY, type LegalDocument } from "./LegalContent";

export type PublicLegalDocument = LegalDocument | "deletion";

function DeletionInstructions() {
  return <>
    <p><strong>Última atualização:</strong> {LEGAL_UPDATED}.</p>
    <p>Esta página explica como pedir a exclusão dos seus dados pessoais tratados pela Escala IMOB, marca operada por {COMPANY.name}, CNPJ {COMPANY.cnpj}. Esta página não coleta dados, e o pedido não é uma exclusão automática: ele é analisado antes de ser executado.</p>
    <h2>1. Se você usou o site ou o Diagnóstico</h2>
    <ol>
      <li>Envie um pedido para <strong>{PRIVACY_EMAIL}</strong> ou pelo WhatsApp <strong>{WHATSAPP_DISPLAY}</strong>, com o assunto “Exclusão de dados”.</li>
      <li>Informe o nome e o e-mail ou WhatsApp usados no Diagnóstico. Não envie senhas, tokens nem documentos.</li>
      <li>Podemos pedir uma confirmação simples de identidade. Respondemos em até 15 dias, informando o que foi excluído ou anonimizado e o que precisa ser conservado por obrigação legal.</li>
    </ol>
    <h2>2. Se você conectou o Facebook, o Instagram ou o WhatsApp à Plataforma</h2>
    <ol>
      <li>Na Plataforma, em Integrações, revogue a conexão. Os tokens de acesso deixam de ser usados.</li>
      <li>No Facebook, acesse Configurações e privacidade &gt; Configurações &gt; Apps e sites, localize o app da Escala IMOB e remova-o. No Instagram, o caminho é Configurações &gt; Apps e sites.</li>
      <li>Para pedir também a exclusão dos dados já recebidos pela integração (leads, conversas e métricas), envie o pedido pelo e-mail acima, indicando a Página, a conta do Instagram ou o número do WhatsApp conectado.</li>
    </ol>
    <p>Revogar a integração interrompe o recebimento de novos dados, mas não apaga os dados recebidos antes. Para isso, faça o pedido do item 3 da seção anterior.</p>
    <h2>3. Se você é lead ou contato de uma imobiliária ou corretor que usa a Plataforma</h2>
    <p>Nesse caso, quem decide sobre seus dados é a imobiliária ou o corretor (controlador). Faça o pedido diretamente a eles. Se preferir, envie para <strong>{PRIVACY_EMAIL}</strong> e encaminharemos ao cliente responsável.</p>
    <p>Consulte a <a href={legalDocuments.privacy.path}>Política de Privacidade</a> para mais informações sobre o tratamento e os seus direitos.</p>
  </>;
}

export function LegalPage({ document }: { document: PublicLegalDocument }) {
  const title = document === "deletion" ? "Exclusão de dados" : legalDocuments[document].title;
  return <>
    <header className="legal-page__header">
      <a href="/" aria-label="Escala IMOB — início"><img src={brandLogo} alt="Escala IMOB" /></a>
      <a href="/">Voltar ao site</a>
    </header>
    <main className="legal-page__main" aria-labelledby="legal-page-title">
      <article className="legal-page__article">
        <h1 id="legal-page-title">{title}</h1>
        {document === "deletion" ? <DeletionInstructions /> : <LegalContent document={document} heading="h2" />}
      </article>
      <nav className="legal-page__nav" aria-label="Documentos jurídicos">
        <a href={legalDocuments.privacy.path} aria-current={document === "privacy" ? "page" : undefined}>{legalDocuments.privacy.title}</a>
        <a href={legalDocuments.terms.path} aria-current={document === "terms" ? "page" : undefined}>{legalDocuments.terms.title}</a>
        <a href={dataDeletionPath} aria-current={document === "deletion" ? "page" : undefined}>Exclusão de dados</a>
      </nav>
    </main>
  </>;
}
