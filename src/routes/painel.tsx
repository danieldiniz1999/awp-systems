import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  BarChart3,
  Eye,
  FileText,
  LogOut,
  MessageCircle,
  Percent,
  Save,
  Settings2,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import {
  fetchConfig,
  fetchEvents,
  fetchLeads,
  loadSession,
  login,
  logout,
  panelUsers,
  saveConfig,
  type Lead,
  type PanelSession,
  type PanelUser,
  type SiteConfig,
  type SiteEvent,
} from "../lib/supabase";

export const Route = createFileRoute("/painel")({
  component: PainelPage,
  head: () => ({
    meta: [
      { title: "Painel | AWP Systems" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

type Periodo = 7 | 30 | 0;

function PainelPage() {
  const [session, setSession] = useState<PanelSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSession(loadSession());
    setReady(true);
  }, []);

  if (!ready) return <Shell />;
  if (!session) return <LoginForm onLogin={setSession} />;
  return (
    <Dashboard
      session={session}
      onLogout={() => {
        logout();
        setSession(null);
      }}
    />
  );
}

function Shell({ children }: { children?: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#050d1f] text-white antialiased">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">{children}</div>
    </div>
  );
}

function LoginForm({ onLogin }: { onLogin: (s: PanelSession) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setErro("");
    setSending(true);
    try {
      const usuario = email.trim().toLowerCase();
      onLogin(await login(usuario.includes("@") ? usuario : `${usuario}@awpsistemas.com.br`, password));
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível entrar.");
    } finally {
      setSending(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/60";

  return (
    <Shell>
      <div className="mx-auto mt-10 max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
        <img src="/logo-v2.png" alt="AWP Systems" width={440} height={119} className="mx-auto h-11 w-auto" />
        <h1 className="mt-5 text-center text-2xl font-black">Painel AWP Systems</h1>
        <p className="mt-2 text-center text-sm text-slate-300">
          Conversões, cliques, leads e as tags do site em um lugar só.
        </p>
        <form onSubmit={onSubmit} className="mt-6 grid gap-3">
          <label className="grid gap-1.5 text-sm font-bold">
            Login
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu login"
              autoComplete="username"
              className={inputClass}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-bold">
            Senha
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Sua senha"
              autoComplete="current-password"
              className={inputClass}
            />
          </label>
          {erro && <p className="text-center text-sm font-bold text-amber-200">{erro}</p>}
          <button
            type="submit"
            disabled={sending}
            className="mt-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-7 py-3.5 text-sm font-black text-[#050d1f] transition hover:brightness-110 disabled:opacity-60"
          >
            {sending ? "Entrando..." : "Entrar no painel"}
          </button>
        </form>
      </div>
    </Shell>
  );
}

function Dashboard({ session, onLogout }: { session: PanelSession; onLogout: () => void }) {
  const [events, setEvents] = useState<SiteEvent[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [config, setConfig] = useState<SiteConfig>({ meta_pixel_id: null, google_tag_id: null });
  const [periodo, setPeriodo] = useState<Periodo>(30);
  const [erro, setErro] = useState("");
  const [salvo, setSalvo] = useState("");
  const [acessos, setAcessos] = useState<PanelUser[]>([]);
  const [novoLogin, setNovoLogin] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [acessoMsg, setAcessoMsg] = useState("");

  useEffect(() => {
    panelUsers(session.token, { action: "list" })
      .then((data) => setAcessos(data.users ?? []))
      .catch(() => {});
    Promise.all([fetchEvents(session.token), fetchLeads(session.token), fetchConfig()])
      .then(([ev, ld, cfg]) => {
        setEvents(ev);
        setLeads(ld);
        if (cfg) setConfig(cfg);
      })
      .catch(() => setErro("Não consegui carregar os dados. Sai e entra de novo, por favor."));
  }, [session.token]);

  const filtrados = useMemo(() => {
    if (!periodo) return events;
    const limite = Date.now() - periodo * 24 * 60 * 60 * 1000;
    return events.filter((e) => new Date(e.created_at).getTime() >= limite);
  }, [events, periodo]);

  const visitas = filtrados.filter((e) => e.tipo === "visita").length;
  const cliques = filtrados.filter((e) => e.tipo === "whatsapp").length;
  const formularios = filtrados.filter((e) => e.tipo === "formulario").length;
  const conversoes = cliques + formularios;
  const taxa = visitas > 0 ? ((conversoes / visitas) * 100).toFixed(1).replace(".", ",") : "0";

  const porServico = useMemo(() => {
    const map = new Map<string, { visitas: number; whatsapp: number; formulario: number }>();
    for (const e of filtrados) {
      const nome = e.servico ?? "Página principal";
      const row = map.get(nome) ?? { visitas: 0, whatsapp: 0, formulario: 0 };
      if (e.tipo === "visita") row.visitas += 1;
      if (e.tipo === "whatsapp") row.whatsapp += 1;
      if (e.tipo === "formulario") row.formulario += 1;
      map.set(nome, row);
    }
    return [...map.entries()].sort(
      (a, b) => b[1].whatsapp + b[1].formulario - (a[1].whatsapp + a[1].formulario),
    );
  }, [filtrados]);

  const ultimosDias = useMemo(() => {
    const dias: { label: string; visitas: number; conversoes: number }[] = [];
    for (let i = 13; i >= 0; i--) {
      const dia = new Date();
      dia.setHours(0, 0, 0, 0);
      dia.setDate(dia.getDate() - i);
      const fim = dia.getTime() + 24 * 60 * 60 * 1000;
      const doDia = events.filter((e) => {
        const t = new Date(e.created_at).getTime();
        return t >= dia.getTime() && t < fim;
      });
      dias.push({
        label: dia.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }),
        visitas: doDia.filter((e) => e.tipo === "visita").length,
        conversoes: doDia.filter((e) => e.tipo !== "visita").length,
      });
    }
    return dias;
  }, [events]);
  const maxDia = Math.max(1, ...ultimosDias.map((d) => d.visitas));

  async function recarregarAcessos() {
    const data = await panelUsers(session.token, { action: "list" });
    setAcessos(data.users ?? []);
  }

  async function onCreateUser(event: FormEvent) {
    event.preventDefault();
    setErro("");
    setAcessoMsg("");
    try {
      await panelUsers(session.token, {
        action: "create",
        login: novoLogin.trim().toLowerCase(),
        senha: novaSenha,
      });
      setNovoLogin("");
      setNovaSenha("");
      setAcessoMsg("Acesso criado. A pessoa já pode entrar no painel com esse login e senha.");
      await recarregarAcessos();
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não consegui criar o acesso.");
    }
  }

  async function onDeleteUser(user: PanelUser) {
    setErro("");
    setAcessoMsg("");
    try {
      await panelUsers(session.token, { action: "delete", id: user.id });
      setAcessoMsg(`Acesso ${user.login} removido.`);
      await recarregarAcessos();
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não consegui remover o acesso.");
    }
  }

  async function onSaveConfig(event: FormEvent) {
    event.preventDefault();
    setErro("");
    setSalvo("");
    const pixel = config.meta_pixel_id?.trim() || null;
    const tag = config.google_tag_id?.trim() || null;
    if (pixel && !/^\d{5,20}$/.test(pixel)) {
      return setErro("O ID do pixel do Meta é só números. Confere e tenta de novo.");
    }
    if (tag && !/^(G|AW|GT)-[A-Z0-9]+$/i.test(tag)) {
      return setErro("A tag do Google começa com G-, AW- ou GT-. Confere e tenta de novo.");
    }
    try {
      await saveConfig(session.token, { meta_pixel_id: pixel, google_tag_id: tag });
      setSalvo("Tags salvas. O site já passa a usar na próxima visita.");
    } catch {
      setErro("Não consegui salvar as tags. Tenta de novo em instantes.");
    }
  }

  const cardClass = "rounded-3xl border border-white/10 bg-white/5 p-5";
  const inputClass =
    "w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/60";

  return (
    <Shell>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img src="/logo-v2.png" alt="AWP Systems" width={440} height={119} className="h-10 w-auto" />
          <div>
            <h1 className="text-xl font-black sm:text-2xl">Conversões e cliques</h1>
            <p className="text-sm text-slate-300">Login: {session.email.replace("@awpsistemas.com.br", "")}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold transition hover:bg-white/10"
        >
          <LogOut className="h-4 w-4" /> Sair
        </button>
      </header>

      {erro && (
        <p className="mt-6 rounded-2xl border border-amber-300/40 bg-amber-300/10 px-4 py-3 text-sm font-bold text-amber-200">
          {erro}
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        {([
          { valor: 7 as Periodo, label: "Últimos 7 dias" },
          { valor: 30 as Periodo, label: "Últimos 30 dias" },
          { valor: 0 as Periodo, label: "Tudo" },
        ]).map((opcao) => (
          <button
            key={opcao.label}
            type="button"
            onClick={() => setPeriodo(opcao.valor)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              periodo === opcao.valor
                ? "bg-gradient-to-r from-sky-500 to-cyan-400 text-[#050d1f]"
                : "border border-white/20 hover:bg-white/10"
            }`}
          >
            {opcao.label}
          </button>
        ))}
      </div>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Eye, label: "Visitas ao site", valor: visitas },
          { icon: MessageCircle, label: "Cliques no WhatsApp", valor: cliques },
          { icon: FileText, label: "Formulários enviados", valor: formularios },
          { icon: Percent, label: "Taxa de conversão", valor: `${taxa}%` },
        ].map((card) => (
          <div key={card.label} className={cardClass}>
            <card.icon className="h-6 w-6 text-cyan-300" />
            <p className="mt-3 text-3xl font-black">{card.valor}</p>
            <p className="mt-1 text-sm text-slate-300">{card.label}</p>
          </div>
        ))}
      </section>

      <section className={`${cardClass} mt-4`}>
        <h2 className="flex items-center gap-2 text-lg font-black">
          <BarChart3 className="h-5 w-5 text-cyan-300" /> Últimos 14 dias
        </h2>
        <p className="mt-1 text-sm text-slate-300">
          Barra azul: visitas. Barra verde: conversões (WhatsApp + formulário).
        </p>
        <div className="mt-6 flex h-40 items-end gap-1.5 sm:gap-3">
          {ultimosDias.map((dia) => (
            <div key={dia.label} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-32 w-full items-end justify-center gap-1">
                <div
                  title={`${dia.label}: ${dia.visitas} visitas`}
                  className="w-2.5 rounded-t bg-cyan-400 sm:w-4"
                  style={{ height: `${Math.max(3, (dia.visitas / maxDia) * 100)}%` }}
                />
                <div
                  title={`${dia.label}: ${dia.conversoes} conversões`}
                  className="w-2.5 rounded-t bg-emerald-400 sm:w-4"
                  style={{ height: `${Math.max(3, (dia.conversoes / maxDia) * 100)}%` }}
                />
              </div>
              <span className="text-[10px] font-bold text-slate-400">{dia.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={`${cardClass} mt-4 overflow-x-auto`}>
        <h2 className="text-lg font-black">Por serviço</h2>
        <table className="mt-4 w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-slate-300">
              <th className="py-2 pr-4 font-bold">Página</th>
              <th className="py-2 pr-4 font-bold">Visitas</th>
              <th className="py-2 pr-4 font-bold">WhatsApp</th>
              <th className="py-2 font-bold">Formulário</th>
            </tr>
          </thead>
          <tbody>
            {porServico.length === 0 && (
              <tr>
                <td colSpan={4} className="py-4 text-slate-300">
                  Ainda sem movimento no período. Assim que o site receber visitas, aparece aqui.
                </td>
              </tr>
            )}
            {porServico.map(([nome, row]) => (
              <tr key={nome} className="border-b border-white/5">
                <td className="py-2.5 pr-4 font-bold">{nome}</td>
                <td className="py-2.5 pr-4">{row.visitas}</td>
                <td className="py-2.5 pr-4">{row.whatsapp}</td>
                <td className="py-2.5">{row.formulario}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={`${cardClass} mt-4`}>
        <h2 className="flex items-center gap-2 text-lg font-black">
          <Users className="h-5 w-5 text-cyan-300" /> Leads do formulário
        </h2>
        {leads.length === 0 ? (
          <p className="mt-3 text-sm text-slate-300">
            Nenhum lead ainda. Quem preencher o formulário do site aparece aqui com nome,
            telefone e segmento.
          </p>
        ) : (
          <ul className="mt-4 grid gap-3">
            {leads.map((lead) => (
              <li
                key={lead.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <div>
                  <p className="font-black">{lead.nome}</p>
                  <p className="text-sm text-slate-300">
                    {lead.segmento} ·{" "}
                    {new Date(lead.created_at).toLocaleString("pt-BR", {
                      day: "2-digit",
                      month: "2-digit",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <a
                  href={`https://wa.me/55${lead.telefone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2 text-sm font-black text-[#050d1f] transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" /> {lead.telefone}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={`${cardClass} mt-4`}>
        <h2 className="flex items-center gap-2 text-lg font-black">
          <ShieldCheck className="h-5 w-5 text-cyan-300" /> Acessos ao painel
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Quem tem acesso vê conversões, leads e tags, e também pode criar novos acessos
          com a mesma autoridade.
        </p>
        <ul className="mt-4 grid gap-3">
          {acessos.map((user) => (
            <li
              key={user.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
            >
              <div>
                <p className="font-black">
                  {user.login}
                  {user.voce && <span className="ml-2 text-sm font-bold text-cyan-300">(você)</span>}
                  {user.invisivel && (
                    <span className="ml-2 text-sm font-bold text-amber-200">
                      invisível para os outros
                    </span>
                  )}
                </p>
                <p className="text-sm text-slate-300">
                  Criado em{" "}
                  {new Date(user.criadoEm).toLocaleDateString("pt-BR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </p>
              </div>
              {!user.voce && (
                <button
                  type="button"
                  onClick={() => void onDeleteUser(user)}
                  className="inline-flex items-center gap-2 rounded-full border border-red-300/40 px-4 py-2 text-sm font-bold text-red-200 transition hover:bg-red-400/10"
                >
                  <Trash2 className="h-4 w-4" /> Remover
                </button>
              )}
            </li>
          ))}
        </ul>
        <form onSubmit={onCreateUser} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-bold">
            Novo login
            <input
              value={novoLogin}
              onChange={(e) => setNovoLogin(e.target.value)}
              placeholder="Ex.: equipe"
              autoComplete="off"
              className={inputClass}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-bold">
            Senha do novo acesso
            <input
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              placeholder="Pelo menos 6 caracteres"
              autoComplete="new-password"
              className={inputClass}
            />
          </label>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-black text-[#050d1f] transition hover:brightness-110"
            >
              <UserPlus className="h-4 w-4" /> Criar acesso
            </button>
            {acessoMsg && <p className="mt-3 text-sm font-bold text-emerald-300">{acessoMsg}</p>}
          </div>
        </form>
      </section>

      <section className={`${cardClass} mt-4`}>
        <h2 className="flex items-center gap-2 text-lg font-black">
          <Settings2 className="h-5 w-5 text-cyan-300" /> Pixel do Meta e tag do Google
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Cola os IDs aqui e salva. O site passa a carregar o pixel e a tag em todas as
          páginas, marcando visita, clique no WhatsApp e envio de formulário. Para desligar,
          apaga o campo e salva.
        </p>
        <form onSubmit={onSaveConfig} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-bold">
            ID do pixel do Meta
            <input
              value={config.meta_pixel_id ?? ""}
              onChange={(e) => setConfig({ ...config, meta_pixel_id: e.target.value })}
              placeholder="Ex.: 123456789012345"
              inputMode="numeric"
              className={inputClass}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-bold">
            Tag do Google (Analytics ou Ads)
            <input
              value={config.google_tag_id ?? ""}
              onChange={(e) => setConfig({ ...config, google_tag_id: e.target.value })}
              placeholder="Ex.: G-XXXXXXXXXX ou AW-XXXXXXXXX"
              className={inputClass}
            />
          </label>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-black text-[#050d1f] transition hover:brightness-110"
            >
              <Save className="h-4 w-4" /> Salvar tags
            </button>
            {salvo && <p className="mt-3 text-sm font-bold text-emerald-300">{salvo}</p>}
          </div>
        </form>
      </section>
    </Shell>
  );
}
