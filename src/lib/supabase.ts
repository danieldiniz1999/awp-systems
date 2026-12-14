// Integração com o Supabase do projeto AWP.
// A chave abaixo é a chave pública (publishable), feita para ficar no site:
// quem protege os dados são as regras do banco (visitante só insere lead e
// evento, nunca lê; leitura e edição só com login no painel).
export const SUPABASE_URL = "https://ahrzrpcygwmoawajwali.supabase.co";
export const SUPABASE_PUBLIC_KEY = "sb_publishable_rtTe2auNSufhjbmo6LITOg_Dl7mEmjG";

export type SiteConfig = {
  meta_pixel_id: string | null;
  google_tag_id: string | null;
};

export type Lead = {
  id: string;
  nome: string;
  telefone: string;
  segmento: string;
  empresa: string | null;
  cidade: string | null;
  mensagem: string | null;
  origem: string | null;
  created_at: string;
};

export type SiteEvent = {
  tipo: "visita" | "whatsapp" | "formulario";
  pagina: string;
  servico: string | null;
  origem: string | null;
  dispositivo: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  created_at: string;
};

function headers(token?: string) {
  return {
    apikey: SUPABASE_PUBLIC_KEY,
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function insertRow(table: string, row: Record<string, unknown>) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: { ...headers(), Prefer: "return=minimal" },
    body: JSON.stringify(row),
  });
  if (!res.ok) throw new Error(`insert ${table}: ${res.status}`);
}

export async function fetchConfig(): Promise<SiteConfig | null> {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/site_config?select=meta_pixel_id,google_tag_id&id=eq.1`,
      { headers: headers() },
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as SiteConfig[];
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export type PanelSession = { token: string; email: string; expiresAt: number };
const SESSION_KEY = "awp-painel-sessao";

export function loadSession(): PanelSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as PanelSession;
    if (!session.token || session.expiresAt < Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

export async function login(email: string, password: string): Promise<PanelSession> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("E-mail ou senha incorretos.");
  const data = (await res.json()) as { access_token: string; expires_in: number };
  const session: PanelSession = {
    token: data.access_token,
    email,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

async function selectRows<T>(path: string, token: string): Promise<T[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, { headers: headers(token) });
  if (!res.ok) throw new Error(`select: ${res.status}`);
  return (await res.json()) as T[];
}

export function fetchEvents(token: string) {
  return selectRows<SiteEvent>(
    "events?select=tipo,pagina,servico,origem,dispositivo,utm_source,utm_medium,utm_campaign,created_at&order=created_at.desc&limit=10000",
    token,
  );
}

export function fetchLeads(token: string) {
  return selectRows<Lead>(
    "leads?select=id,nome,telefone,segmento,empresa,cidade,mensagem,origem,created_at&order=created_at.desc&limit=500",
    token,
  );
}

export async function saveConfig(token: string, config: SiteConfig) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/site_config?id=eq.1`, {
    method: "PATCH",
    headers: { ...headers(token), Prefer: "return=minimal" },
    body: JSON.stringify({ ...config, updated_at: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`config: ${res.status}`);
}

export type PanelUser = {
  id: string;
  login: string;
  email: string;
  criadoEm: string;
  voce: boolean;
  invisivel: boolean;
};

/** Acessos do painel, pela função no servidor que esconde o login do Daniel. */
export async function panelUsers(
  token: string,
  body: { action: "list" | "create" | "delete"; login?: string; senha?: string; id?: string },
): Promise<{ users?: PanelUser[] }> {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/painel-usuarios`, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as { users?: PanelUser[]; erro?: string };
  if (!res.ok) throw new Error(data.erro ?? "Não consegui concluir. Tenta de novo.");
  return data;
}

export type ManualConversion = {
  id: string;
  data: string;
  servico: string;
  quantidade: number;
  observacao: string | null;
  criado_por: string | null;
  created_at: string;
};

export function fetchManualConversions(token: string) {
  return selectRows<ManualConversion>(
    "conversoes_manuais?select=id,data,servico,quantidade,observacao,criado_por,created_at&order=data.desc,created_at.desc&limit=1000",
    token,
  );
}

export async function insertManualConversion(
  token: string,
  row: { data: string; servico: string; quantidade: number; observacao: string | null; criado_por: string },
) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/conversoes_manuais`, {
    method: "POST",
    headers: { ...headers(token), Prefer: "return=minimal" },
    body: JSON.stringify(row),
  });
  if (!res.ok) throw new Error(`conversao: ${res.status}`);
}

export async function deleteManualConversion(token: string, id: string) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/conversoes_manuais?id=eq.${id}`, {
    method: "DELETE",
    headers: headers(token),
  });
  if (!res.ok) throw new Error(`conversao delete: ${res.status}`);
}


/** Quem já entrou no painel neste aparelho não conta visita nem conversão. */
export function hasPanelSession(): boolean {
  return loadSession() !== null;
}
