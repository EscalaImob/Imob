import type { WhatsappEmbeddedSignupConfig } from "./metaApi";

/**
 * Official WhatsApp Embedded Signup (v4) through the Facebook JS SDK. The client logs in with its own
 * Facebook account and shares its own WABA and phone number; the SDK returns a short-lived code that only
 * the server exchanges. No token or secret ever reaches the browser.
 */
type FbLoginResponse = { authResponse?: { code?: string } | null };
type FbSdk = {
  init(options: { appId: string; autoLogAppEvents: boolean; xfbml: boolean; version: string }): void;
  login(callback: (response: FbLoginResponse) => void, options: Record<string, unknown>): void;
};
declare global { interface Window { FB?: FbSdk; fbAsyncInit?: () => void } }

const SDK_URL = "https://connect.facebook.net/en_US/sdk.js";
let loading: Promise<FbSdk> | null = null;

function loadSdk(config: WhatsappEmbeddedSignupConfig): Promise<FbSdk> {
  if (window.FB) return Promise.resolve(window.FB);
  if (loading) return loading;
  loading = new Promise<FbSdk>((resolve, reject) => {
    window.fbAsyncInit = () => {
      if (!window.FB) { reject(new Error("SDK_UNAVAILABLE")); return; }
      window.FB.init({ appId: config.appId, autoLogAppEvents: true, xfbml: false, version: config.graphVersion });
      resolve(window.FB);
    };
    const script = document.createElement("script");
    script.src = SDK_URL; script.async = true; script.defer = true; script.crossOrigin = "anonymous";
    script.onerror = () => { loading = null; reject(new Error("SDK_UNAVAILABLE")); };
    document.body.appendChild(script);
  });
  return loading;
}

export interface EmbeddedSignupResult { code: string; wabaId: string; phoneNumberId: string }

export function parseEmbeddedSignupMessage(origin: string, data: unknown): { finished: true; wabaId: string; phoneNumberId: string } | { finished: false; cancelled: boolean } | null {
  let host: string;
  try { host = new URL(origin).hostname; } catch { return null; }
  if (host !== "facebook.com" && !host.endsWith(".facebook.com")) return null;
  let payload: unknown = data;
  if (typeof data === "string") { try { payload = JSON.parse(data); } catch { return null; } }
  if (!payload || typeof payload !== "object") return null;
  const p = payload as { type?: unknown; event?: unknown; data?: Record<string, unknown> };
  if (p.type !== "WA_EMBEDDED_SIGNUP") return null;
  if (typeof p.event === "string" && p.event.startsWith("FINISH")) {
    const wabaId = p.data?.waba_id, phoneNumberId = p.data?.phone_number_id;
    if (typeof wabaId === "string" && /^\d{1,64}$/u.test(wabaId) && typeof phoneNumberId === "string" && /^\d{1,64}$/u.test(phoneNumberId)) return { finished: true, wabaId, phoneNumberId };
    return null;
  }
  if (p.event === "CANCEL" || p.event === "ERROR") return { finished: false, cancelled: true };
  return null;
}

export async function launchWhatsappEmbeddedSignup(config: WhatsappEmbeddedSignupConfig): Promise<EmbeddedSignupResult> {
  const fb = await loadSdk(config);
  return new Promise<EmbeddedSignupResult>((resolve, reject) => {
    let ids: { wabaId: string; phoneNumberId: string } | null = null;
    let code: string | null = null;
    let done = false;
    const finish = (error?: Error) => {
      if (done) return;
      if (!error && !(ids && code)) return;
      done = true; window.removeEventListener("message", onMessage);
      if (error) reject(error); else resolve({ code: code!, ...ids! });
    };
    const onMessage = (event: MessageEvent) => {
      const parsed = parseEmbeddedSignupMessage(event.origin, event.data);
      if (!parsed) return;
      if (parsed.finished) { ids = { wabaId: parsed.wabaId, phoneNumberId: parsed.phoneNumberId }; finish(); }
      else finish(new Error("CANCELLED"));
    };
    window.addEventListener("message", onMessage);
    fb.login((response) => {
      const value = response.authResponse?.code;
      if (typeof value !== "string" || !value) { finish(new Error("CANCELLED")); return; }
      code = value; finish();
      // The session info message may arrive slightly after the code.
      window.setTimeout(() => finish(new Error("INCOMPLETE")), 15_000);
    }, { config_id: config.configId, response_type: "code", override_default_response_type: true, extras: { setup: {}, featureType: "", sessionInfoVersion: "3" } });
  });
}
