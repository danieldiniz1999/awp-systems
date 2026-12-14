import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  AreaChart,
  BarChart3,
  CalendarDays,
  ChartPie,
  LineChart,
  Clock,
  Eye,
  FileText,
  Globe,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  MonitorSmartphone,
  Percent,
  PlusCircle,
  Save,
  Settings2,
  ShieldCheck,
  Trash2,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import {
  deleteManualConversion,
  fetchConfig,
  fetchEvents,
  fetchLeads,
  fetchManualConversions,
  insertManualConversion,
  loadSession,
  login,
  logout,
  panelUsers,
  saveConfig,
  type Lead,
  type ManualConversion,
  type PanelSession,
  type PanelUser,
  type SiteConfig,
  type SiteEvent,
} from "../lib/supabase";
import { services } from "../lib/services";
import { ModernDate, ModernSelect } from "../components/modern-controls";

export const Route = createFileRoute("/painel")({
  component: PainelPage,
  head: () => ({
    meta: [
      { title: "Painel ADM | AWP Systems" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

type Periodo = 7 | 14 | 30;
type Tela = "geral" | "visitas" | "conversoes" | "leads" | "acessos" | "tags";

const cardClass = "rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6";
const inputClass =
  "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white shadow-inner shadow-black/20 backdrop-blur transition placeholder:font-normal placeholder:text-slate-400 hover:border-cyan-300/40 focus:border-cyan-300 focus:bg-white/10 focus:outline-none focus:ring-4 focus:ring-cyan-400/20";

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

function Shell({ children }: { children?: ReactNode }) {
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
      onLogin(
        await login(usuario.includes("@") ? usuario : `${usuario}@awpsistemas.com.br`, password),
      );
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível entrar.");
    } finally {
      setSending(false);
    }
  }

  return (
    <Shell>
      <div className="mx-auto mt-10 max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
        <img src="/logo-v2.png" alt="AWP Systems" width={440} height={119} className="mx-auto h-11 w-auto" />
        <h1 className="mt-5 text-center text-2xl font-black">Painel ADM</h1>
        <p className="mt-2 text-center text-sm text-slate-300">
          Visitas, conversões, leads e as tags do site em um lugar só.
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

function detalhesLead(lead: Lead): [string, string][] {
  const partes = (lead.origem ?? "").split(" | ").map((parte) => parte.trim());
  const pagina = partes[0] || "-";
  const extras = new Map<string, string>();
  for (const parte of partes.slice(1)) {
    const separador = parte.indexOf(": ");
    if (separador > 0) extras.set(parte.slice(0, separador), parte.slice(separador + 2));
  }
  const linhas: [string, string][] = [
    ["Telefone", formatarTelefone(lead.telefone)],
    ["Segmento", lead.segmento],
  ];
  const empresa = lead.empresa || extras.get("Empresa");
  const cidade = lead.cidade || extras.get("Cidade");
  const mensagem = lead.mensagem || extras.get("Mensagem");
  if (empresa) linhas.push(["Empresa", empresa]);
  if (cidade) linhas.push(["Cidade", cidade]);
  if (mensagem) linhas.push(["O que a pessoa precisa", mensagem]);
  linhas.push(["Página de onde veio", pagina]);
  return linhas;
}

function Dashboard({ session, onLogout }: { session: PanelSession; onLogout: () => void }) {
  const [tela, setTela] = useState<Tela>("geral");
  const [events, setEvents] = useState<SiteEvent[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [leadAberto, setLeadAberto] = useState<Lead | null>(null);
  const [config, setConfig] = useState<SiteConfig>({ meta_pixel_id: null, google_tag_id: null });
  const [periodo, setPeriodo] = useState<Periodo>(30);
  const [mes, setMes] = useState("");
  const [tipoGrafico, setTipoGrafico] = useState<"barras" | "linhas" | "area" | "rosca">("barras");
  const [erro, setErro] = useState("");
  const [salvo, setSalvo] = useState("");
  const [acessos, setAcessos] = useState<PanelUser[]>([]);
  const [novoLogin, setNovoLogin] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [acessoMsg, setAcessoMsg] = useState("");
  const [modalAcesso, setModalAcesso] = useState(false);
  const [conversoesManuais, setConversoesManuais] = useState<ManualConversion[]>([]);
  const [convData, setConvData] = useState(() => new Date().toISOString().slice(0, 10));
  const [convServico, setConvServico] = useState("");
  const [convQuantidade, setConvQuantidade] = useState("1");
  const [convObs, setConvObs] = useState("");
  const [convMsg, setConvMsg] = useState("");

  useEffect(() => {
    panelUsers(session.token, { action: "list" })
      .then((data) => setAcessos(data.users ?? []))
      .catch(() => {});
    Promise.all([
      fetchEvents(session.token),
      fetchLeads(session.token),
      fetchConfig(),
      fetchManualConversions(session.token),
    ])
      .then(([ev, ld, cfg, conv]) => {
        setEvents(ev);
        setLeads(ld);
        setConversoesManuais(conv);
        if (cfg) setConfig(cfg);
      })
      .catch(() => setErro("Não consegui carregar os dados. Sai e entra de novo, por favor."));
  }, [session.token]);

  const filtrados = useMemo(() => {
    if (mes) return events.filter((e) => e.created_at.slice(0, 7) === mes);
    const limite = Date.now() - periodo * 24 * 60 * 60 * 1000;
    return events.filter((e) => new Date(e.created_at).getTime() >= limite);
  }, [events, periodo, mes]);

  const visitasEventos = useMemo(() => filtrados.filter((e) => e.tipo === "visita"), [filtrados]);
  const visitas = visitasEventos.length;
  const cliquesWhatsapp = filtrados.filter((e) => e.tipo === "whatsapp").length;
  const formularios = filtrados.filter((e) => e.tipo === "formulario").length;

  const conversoesFiltradas = useMemo(() => {
    if (mes) return conversoesManuais.filter((c) => c.data.slice(0, 7) === mes);
    const limite = new Date(Date.now() - periodo * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    return conversoesManuais.filter((c) => c.data >= limite);
  }, [conversoesManuais, periodo, mes]);
  const conversoes = conversoesFiltradas.reduce((total, c) => total + c.quantidade, 0);
  const taxa = visitas > 0 ? ((conversoes / visitas) * 100).toFixed(1).replace(".", ",") : "0";

  const porServico = useMemo(() => {
    const map = new Map<string, { visitas: number; conversoes: number }>();
    for (const e of visitasEventos) {
      const nome = e.servico ?? "Página principal";
      const row = map.get(nome) ?? { visitas: 0, conversoes: 0 };
      row.visitas += 1;
      map.set(nome, row);
    }
    for (const c of conversoesFiltradas) {
      const row = map.get(c.servico) ?? { visitas: 0, conversoes: 0 };
      row.conversoes += c.quantidade;
      map.set(c.servico, row);
    }
    return [...map.entries()].sort((a, b) => b[1].visitas - a[1].visitas);
  }, [visitasEventos, conversoesFiltradas]);

  const ultimosDias = useMemo(() => {
    const dias: { label: string; visitas: number; conversoes: number }[] = [];
    const totalDias = mes
      ? new Date(Number(mes.slice(0, 4)), Number(mes.slice(5, 7)), 0).getDate()
      : periodo;
    for (let i = totalDias - 1; i >= 0; i--) {
      const dia = mes
        ? new Date(Number(mes.slice(0, 4)), Number(mes.slice(5, 7)) - 1, totalDias - i)
        : new Date();
      dia.setHours(0, 0, 0, 0);
      if (!mes) dia.setDate(dia.getDate() - i);
      const fim = dia.getTime() + 24 * 60 * 60 * 1000;
      const doDia = events.filter((e) => {
        const t = new Date(e.created_at).getTime();
        return t >= dia.getTime() && t < fim && e.tipo === "visita";
      });
      const dataDia = dia.toISOString().slice(0, 10);
      dias.push({
        label: dia.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }),
        visitas: doDia.length,
        conversoes: conversoesManuais
          .filter((c) => c.data === dataDia)
          .reduce((total, c) => total + c.quantidade, 0),
      });
    }
    return dias;
  }, [events, conversoesManuais, periodo, mes]);
  const maxDia = Math.max(1, ...ultimosDias.map((d) => d.visitas));

  const hoje = new Date().toISOString().slice(0, 10);
  const ontem = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const visitasHoje = events.filter(
    (e) => e.tipo === "visita" && e.created_at.slice(0, 10) === hoje,
  ).length;
  const visitasOntem = events.filter(
    (e) => e.tipo === "visita" && e.created_at.slice(0, 10) === ontem,
  ).length;
  const mediaDia = (visitas / (mes ? 30 : periodo)).toFixed(1).replace(".", ",");
  const melhorDia = ultimosDias.reduce(
    (melhor, dia) => (dia.visitas > melhor.visitas ? dia : melhor),
    ultimosDias[0] ?? { label: "-", visitas: 0, conversoes: 0 },
  );

  const porOrigem = useMemo(() => agrupar(visitasEventos, (e) => nomeOrigem(e)), [visitasEventos]);
  const porDispositivo = useMemo(
    () => agrupar(visitasEventos, (e) => e.dispositivo ?? "não registrado"),
    [visitasEventos],
  );
  const porCampanha = useMemo(
    () =>
      agrupar(
        visitasEventos.filter((e) => e.utm_campaign || e.utm_source),
        (e) => [e.utm_source, e.utm_medium, e.utm_campaign].filter(Boolean).join(" / "),
      ),
    [visitasEventos],
  );
  const porHora = useMemo(() => {
    const horas = Array.from({ length: 24 }, (_, h) => ({ hora: h, visitas: 0 }));
    for (const e of visitasEventos) {
      const hora = horas[new Date(e.created_at).getHours()];
      if (hora) hora.visitas += 1;
    }
    return horas;
  }, [visitasEventos]);
  const maxHora = Math.max(1, ...porHora.map((h) => h.visitas));
  const porDiaSemana = useMemo(() => {
    const nomes = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
    const dias = nomes.map((nome) => ({ nome, visitas: 0 }));
    for (const e of visitasEventos) {
      const dia = dias[new Date(e.created_at).getDay()];
      if (dia) dia.visitas += 1;
    }
    return dias;
  }, [visitasEventos]);
  const maxDiaSemana = Math.max(1, ...porDiaSemana.map((d) => d.visitas));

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
      setModalAcesso(false);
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

  async function onAddConversion(event: FormEvent) {
    event.preventDefault();
    setErro("");
    setConvMsg("");
    const quantidade = Number.parseInt(convQuantidade, 10);
    if (!convData) return setErro("Escolhe a data da conversão.");
    if (!convServico) return setErro("Escolhe o serviço da conversão.");
    if (!Number.isFinite(quantidade) || quantidade < 1) {
      return setErro("A quantidade precisa ser pelo menos 1.");
    }
    try {
      await insertManualConversion(session.token, {
        data: convData,
        servico: convServico,
        quantidade,
        observacao: convObs.trim() || null,
        criado_por: session.email,
      });
      setConvObs("");
      setConvQuantidade("1");
      setConvMsg("Conversão registrada.");
      setConversoesManuais(await fetchManualConversions(session.token));
    } catch {
      setErro("Não consegui registrar a conversão. Tenta de novo.");
    }
  }

  async function onDeleteConversion(conv: ManualConversion) {
    setErro("");
    setConvMsg("");
    try {
      await deleteManualConversion(session.token, conv.id);
      setConversoesManuais(await fetchManualConversions(session.token));
    } catch {
      setErro("Não consegui apagar a conversão. Tenta de novo.");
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
      setSalvo("Ativos salvos. O site já passa a usar na próxima visita.");
    } catch {
      setErro("Não consegui salvar os ativos. Tenta de novo em instantes.");
    }
  }

  const telas: { id: Tela; label: string; icon: typeof Eye }[] = [
    { id: "geral", label: "Visão geral", icon: LayoutDashboard },
    { id: "visitas", label: "Visitas", icon: Eye },
    { id: "conversoes", label: "Conversões", icon: TrendingUp },
    { id: "leads", label: "Leads", icon: Users },
    { id: "acessos", label: "Acessos", icon: ShieldCheck },
    { id: "tags", label: "Pixel e Tag", icon: Settings2 },
  ];

  const tituloGrafico = mes
    ? new Date(`${mes}-02T12:00:00`).toLocaleDateString("pt-BR", { month: "long", year: "numeric" })
    : `Últimos ${periodo} dias`;
  const grafico = (
    <section className={cardClass}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-black capitalize">
            <BarChart3 className="h-5 w-5 text-cyan-300" /> {tituloGrafico}
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Azul: visitas ao site. Verde: conversões que você informou no painel.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {([
            { valor: 7 as Periodo, label: "07 dias" },
            { valor: 14 as Periodo, label: "14 dias" },
            { valor: 30 as Periodo, label: "30 dias" },
          ]).map((opcao) => (
            <button
              key={opcao.label}
              type="button"
              onClick={() => {
                setPeriodo(opcao.valor);
                setMes("");
              }}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                !mes && periodo === opcao.valor
                  ? "bg-gradient-to-r from-sky-500 to-cyan-400 text-[#050d1f]"
                  : "border border-white/20 hover:bg-white/10"
              }`}
            >
              {opcao.label}
            </button>
          ))}
          <div className="w-48">
            <ModernSelect
              pill
              value={mes}
              onChange={setMes}
              placeholder="Filtrar por mês"
              ariaLabel="Filtrar por mês"
              options={[{ value: "", label: "Filtrar por mês" }, ...ultimosMeses().map((m) => ({ value: m.valor, label: m.label }))]}
            />
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {([
          { id: "barras" as const, label: "Barras", icon: BarChart3 },
          { id: "linhas" as const, label: "Linhas", icon: LineChart },
          { id: "area" as const, label: "Área", icon: AreaChart },
          { id: "rosca" as const, label: "Rosca", icon: ChartPie },
        ]).map((tipo) => (
          <button
            key={tipo.id}
            type="button"
            onClick={() => setTipoGrafico(tipo.id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
              tipoGrafico === tipo.id
                ? "bg-white text-[#050d1f]"
                : "border border-white/20 hover:bg-white/10"
            }`}
          >
            <tipo.icon className="h-4 w-4" /> {tipo.label}
          </button>
        ))}
      </div>
      {tipoGrafico === "barras" && (
        <div className={`mt-6 flex items-end gap-1.5 sm:gap-2 ${ultimosDias.length > 14 ? "h-52" : "h-44"}`}>
          {ultimosDias.map((dia) => (
            <div key={dia.label} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-36 w-full items-end justify-center gap-1">
                <div
                  title={`${dia.label}: ${dia.visitas} visitas`}
                  className="w-2.5 rounded-t bg-gradient-to-t from-sky-600 to-cyan-300 sm:w-4"
                  style={{ height: `${Math.max(3, (dia.visitas / maxDia) * 100)}%` }}
                />
                <div
                  title={`${dia.label}: ${dia.conversoes} conversões`}
                  className="w-2.5 rounded-t bg-gradient-to-t from-emerald-600 to-emerald-300 sm:w-4"
                  style={{ height: `${Math.max(3, (dia.conversoes / maxDia) * 100)}%` }}
                />
              </div>
              <span
                className={`whitespace-nowrap font-bold text-slate-400 ${
                  ultimosDias.length > 14
                    ? "-rotate-45 text-[9px]"
                    : "text-[10px]"
                }`}
              >
                {dia.label}
              </span>
            </div>
          ))}
        </div>
      )}
      {(tipoGrafico === "linhas" || tipoGrafico === "area") && (
        <GraficoLinha dias={ultimosDias} max={maxDia} area={tipoGrafico === "area"} />
      )}
      {tipoGrafico === "rosca" && <GraficoRosca itens={porServico} />}
    </section>
  );

  const tabelaServicos = (
    <section className={`${cardClass} overflow-x-auto`}>
      <h2 className="text-lg font-black">Por serviço</h2>
      <table className="mt-4 w-full min-w-[520px] text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 text-slate-300">
            <th className="py-2 pr-4 font-bold">Página</th>
            <th className="py-2 pr-4 font-bold">Visitas</th>
            <th className="py-2 pr-4 font-bold">Conversões informadas</th>
            <th className="py-2 font-bold">Taxa</th>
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
              <td className="py-2.5 pr-4">{row.conversoes}</td>
              <td className="py-2.5">
                {row.visitas > 0
                  ? `${((row.conversoes / row.visitas) * 100).toFixed(1).replace(".", ",")}%`
                  : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );

  return (
    <Shell>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img src="/logo-v2.png" alt="AWP Systems" width={440} height={119} className="h-10 w-auto" />
          <div>
            <h1 className="text-xl font-black sm:text-2xl">Painel ADM</h1>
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

      <nav className="mt-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {telas.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTela(item.id)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${
              tela === item.id
                ? "bg-gradient-to-r from-sky-500 to-cyan-400 text-[#050d1f]"
                : "border border-white/20 hover:bg-white/10"
            }`}
          >
            <item.icon className="h-4 w-4" /> {item.label}
          </button>
        ))}
      </nav>

      {erro && (
        <p className="mt-6 rounded-2xl border border-amber-300/40 bg-amber-300/10 px-4 py-3 text-sm font-bold text-amber-200">
          {erro}
        </p>
      )}


      {tela === "geral" && (
        <div className="mt-6 grid gap-4">
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Eye, label: "Visitas ao site", valor: visitas },
              { icon: TrendingUp, label: "Conversões informadas", valor: conversoes },
              { icon: Percent, label: "Taxa de conversão", valor: `${taxa}%` },
              { icon: Users, label: "Leads do formulário", valor: leads.length },
            ].map((card) => (
              <div key={card.label} className={cardClass}>
                <card.icon className="h-6 w-6 text-cyan-300" />
                <p className="mt-3 text-3xl font-black">{card.valor}</p>
                <p className="mt-1 text-sm text-slate-300">{card.label}</p>
              </div>
            ))}
          </section>
          {grafico}
          {tabelaServicos}
        </div>
      )}

      {tela === "visitas" && (
        <div className="mt-6 grid gap-4">
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Eye, label: "Visitas no período", valor: visitas },
              { icon: CalendarDays, label: "Visitas hoje", valor: visitasHoje },
              { icon: MessageCircle, label: "Cliques no WhatsApp", valor: cliquesWhatsapp },
              { icon: FileText, label: "Formulários enviados", valor: formularios },
            ].map((card) => (
              <div key={card.label} className={cardClass}>
                <card.icon className="h-6 w-6 text-cyan-300" />
                <p className="mt-3 text-3xl font-black">{card.valor}</p>
                <p className="mt-1 text-sm text-slate-300">{card.label}</p>
              </div>
            ))}
          </section>
          {grafico}
          {tabelaServicos}
          <section className="grid gap-4 lg:grid-cols-2">
            <div className={cardClass}>
              <h2 className="flex items-center gap-2 text-lg font-black">
                <Globe className="h-5 w-5 text-cyan-300" /> De onde vieram
              </h2>
              <Barras itens={porOrigem} vazio="Ainda sem visitas no período." />
            </div>
            <div className={cardClass}>
              <h2 className="flex items-center gap-2 text-lg font-black">
                <MonitorSmartphone className="h-5 w-5 text-cyan-300" /> Celular ou computador
              </h2>
              <Barras itens={porDispositivo} vazio="Ainda sem visitas no período." />
            </div>
            <div className={cardClass}>
              <h2 className="flex items-center gap-2 text-lg font-black">
                <Clock className="h-5 w-5 text-cyan-300" /> Horário das visitas
              </h2>
              <div className="mt-6 flex h-32 items-end gap-1">
                {porHora.map((h) => (
                  <div key={h.hora} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      title={`${h.hora}h: ${h.visitas} visitas`}
                      className="w-full rounded-t bg-cyan-400"
                      style={{ height: `${Math.max(3, (h.visitas / maxHora) * 100)}%` }}
                    />
                    <span className="text-[9px] font-bold text-slate-400">
                      {h.hora % 3 === 0 ? `${h.hora}h` : ""}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className={cardClass}>
              <h2 className="flex items-center gap-2 text-lg font-black">
                <CalendarDays className="h-5 w-5 text-cyan-300" /> Dia da semana
              </h2>
              <div className="mt-5 grid gap-3">
                {porDiaSemana.map((dia) => (
                  <div key={dia.nome} className="grid grid-cols-[90px_1fr_40px] items-center gap-3 text-sm">
                    <span className="font-bold">{dia.nome}</span>
                    <div className="h-3 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-cyan-400"
                        style={{ width: `${(dia.visitas / maxDiaSemana) * 100}%` }}
                      />
                    </div>
                    <span className="text-right font-bold">{dia.visitas}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section className={cardClass}>
            <h2 className="flex items-center gap-2 text-lg font-black">
              <TrendingUp className="h-5 w-5 text-cyan-300" /> Campanhas (UTM)
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Visitas que chegaram por link de anúncio com marcação UTM.
            </p>
            <Barras itens={porCampanha} vazio="Nenhuma visita de campanha marcada ainda." />
          </section>
        </div>
      )}

      {tela === "conversoes" && (
        <div className="mt-6 grid gap-4">
          <section className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: TrendingUp, label: "Conversões informadas", valor: conversoes },
              { icon: Eye, label: "Visitas no período", valor: visitas },
              { icon: Percent, label: "Taxa de conversão", valor: `${taxa}%` },
            ].map((card) => (
              <div key={card.label} className={cardClass}>
                <card.icon className="h-6 w-6 text-cyan-300" />
                <p className="mt-3 text-3xl font-black">{card.valor}</p>
                <p className="mt-1 text-sm text-slate-300">{card.label}</p>
              </div>
            ))}
          </section>
          <section className={cardClass}>
            <h2 className="flex items-center gap-2 text-lg font-black">
              <PlusCircle className="h-5 w-5 text-cyan-300" /> Informar conversão
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              As visitas o painel conta sozinho. As conversões você informa aqui: data,
              serviço e quantas foram. Elas entram nos números e no gráfico na hora.
            </p>
            <form onSubmit={onAddConversion} className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="grid gap-1.5 text-sm font-bold">
                Data
                <ModernDate value={convData} onChange={setConvData} ariaLabel="Data da conversão" />
              </label>
              <label className="grid gap-1.5 text-sm font-bold">
                Serviço
                <ModernSelect
                  value={convServico}
                  onChange={setConvServico}
                  placeholder="Escolha o serviço"
                  ariaLabel="Serviço da conversão"
                  options={[
                    ...services.map((service) => ({ value: service.title, label: service.title })),
                    { value: "Página principal", label: "Página principal" },
                    { value: "Outro", label: "Outro" },
                  ]}
                />
              </label>
              <label className="grid gap-1.5 text-sm font-bold">
                Quantidade
                <input
                  type="number"
                  min={1}
                  value={convQuantidade}
                  onChange={(e) => setConvQuantidade(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="grid gap-1.5 text-sm font-bold">
                Observação (opcional)
                <input
                  value={convObs}
                  onChange={(e) => setConvObs(e.target.value)}
                  placeholder="Ex.: fechou pelo WhatsApp"
                  className={inputClass}
                />
              </label>
              <div className="sm:col-span-2 lg:col-span-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-black text-[#050d1f] transition hover:brightness-110"
                >
                  <PlusCircle className="h-4 w-4" /> Registrar conversão
                </button>
                {convMsg && <p className="mt-3 text-sm font-bold text-emerald-300">{convMsg}</p>}
              </div>
            </form>
          </section>
          <section className={cardClass}>
            <h2 className="text-lg font-black">Conversões registradas</h2>
            {conversoesManuais.length === 0 ? (
              <p className="mt-3 text-sm text-slate-300">
                Nenhuma conversão informada ainda. Registra a primeira no formulário acima.
              </p>
            ) : (
              <ul className="mt-4 grid gap-3">
                {conversoesManuais.slice(0, 50).map((conv) => (
                  <li
                    key={conv.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <div>
                      <p className="font-black">
                        {conv.quantidade} {conv.quantidade === 1 ? "conversão" : "conversões"} ·{" "}
                        {conv.servico}
                      </p>
                      <p className="text-sm text-slate-300">
                        {new Date(`${conv.data}T12:00:00`).toLocaleDateString("pt-BR")}
                        {conv.observacao ? ` · ${conv.observacao}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void onDeleteConversion(conv)}
                      className="inline-flex items-center gap-2 rounded-full border border-red-300/40 px-4 py-2 text-sm font-bold text-red-200 transition hover:bg-red-400/10"
                    >
                      <Trash2 className="h-4 w-4" /> Apagar
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
          {grafico}
        </div>
      )}

      {tela === "leads" && (
        <section className={`${cardClass} mt-6`}>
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
                <li key={lead.id}>
                  <button
                    type="button"
                    onClick={() => setLeadAberto(lead)}
                    className="flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:border-cyan-300/40 hover:bg-white/10"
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
                      <p className="mt-0.5 text-xs font-bold text-cyan-300">
                        Toque para ver os dados completos
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2 text-sm font-black text-[#050d1f]">
                      <MessageCircle className="h-4 w-4" /> {formatarTelefone(lead.telefone)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tela === "acessos" && (
        <section className={`${cardClass} mt-6`}>
          <h2 className="flex items-center gap-2 text-lg font-black">
            <ShieldCheck className="h-5 w-5 text-cyan-300" /> Acessos ao painel
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Quem tem acesso vê visitas, conversões, leads e tags, e também pode criar novos
            acessos com a mesma autoridade.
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
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setModalAcesso(true)}
              className="btn-glow shine relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-black text-[#050d1f] transition hover:brightness-110"
            >
              <UserPlus className="h-4 w-4" /> Novo acesso
            </button>
            {acessoMsg && <p className="text-sm font-bold text-emerald-300">{acessoMsg}</p>}
          </div>
          {modalAcesso && (
            <div
              className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
              role="dialog"
              aria-modal="true"
              aria-label="Criar novo acesso"
              onClick={() => setModalAcesso(false)}
            >
              <form
                onSubmit={onCreateUser}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-[2rem] border border-cyan-300/20 bg-gradient-to-b from-[#0a2540] to-[#050d1f] p-6 shadow-2xl shadow-cyan-500/10 sm:p-8"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 text-[#050d1f]">
                  <UserPlus className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-center text-xl font-black">Novo acesso ao painel</h3>
                <p className="mt-2 text-center text-sm leading-relaxed text-slate-300">
                  A pessoa entra com esse login e senha e tem a mesma autoridade de quem já
                  está no painel.
                </p>
                <div className="mt-6 grid gap-4">
                  <label className="grid gap-1.5 text-sm font-bold">
                    Login
                    <input
                      value={novoLogin}
                      onChange={(e) => setNovoLogin(e.target.value)}
                      placeholder="Ex.: equipe"
                      autoComplete="off"
                      autoFocus
                      className={inputClass}
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-bold">
                    Senha
                    <input
                      value={novaSenha}
                      onChange={(e) => setNovaSenha(e.target.value)}
                      placeholder="Pelo menos 6 caracteres"
                      autoComplete="new-password"
                      className={inputClass}
                    />
                  </label>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setModalAcesso(false)}
                    className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold transition hover:bg-white/10"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-black text-[#050d1f] transition hover:brightness-110"
                  >
                    Criar acesso
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>
      )}

      {tela === "tags" && (
        <section className={`${cardClass} mt-6`}>
          <h2 className="flex items-center gap-2 text-lg font-black">
            <Settings2 className="h-5 w-5 text-cyan-300" /> Pixel do Meta e tag do Google
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Cola os IDs aqui e salva. O site passa a carregar o pixel e a tag em todas as
            páginas, marcando visita, clique no WhatsApp e envio de formulário. Para
            desligar, apaga o campo e salva.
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
                <Save className="h-4 w-4" /> Salvar Ativos
              </button>
              {salvo && <p className="mt-3 text-sm font-bold text-emerald-300">{salvo}</p>}
            </div>
          </form>
        </section>
      )}
      {leadAberto && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setLeadAberto(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-white/15 bg-[#0a1730] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-black">{leadAberto.nome}</h3>
                <p className="mt-1 text-sm text-slate-300">
                  {new Date(leadAberto.created_at).toLocaleString("pt-BR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLeadAberto(null)}
                aria-label="Fechar"
                className="rounded-full border border-white/20 px-3 py-1.5 text-sm font-black transition hover:bg-white/10"
              >
                ✕
              </button>
            </div>
            <dl className="mt-5 grid gap-3 text-sm">
              {detalhesLead(leadAberto).map(([rotulo, valor]) => (
                <div key={rotulo} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <dt className="text-xs font-black uppercase tracking-wide text-cyan-300">{rotulo}</dt>
                  <dd className="mt-1 font-bold leading-relaxed">{valor}</dd>
                </div>
              ))}
            </dl>
            <a
              href={`https://wa.me/55${leadAberto.telefone.replace(/\D/g, "")}?text=${encodeURIComponent(
                `Olá, ${leadAberto.nome.trim().split(" ")[0]}! Aqui é da AWP Systems. Recebemos seu contato pelo site sobre ${leadAberto.segmento}. Posso te passar mais informações?`,
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-3.5 text-sm font-black text-[#050d1f] transition hover:brightness-110"
            >
              <MessageCircle className="h-5 w-5" /> Chamar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </Shell>
  );
}

function agrupar(eventos: SiteEvent[], chave: (e: SiteEvent) => string) {
  const map = new Map<string, number>();
  for (const e of eventos) {
    const nome = chave(e);
    map.set(nome, (map.get(nome) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([nome, visitas]) => ({ nome, visitas }))
    .sort((a, b) => b.visitas - a.visitas);
}

function nomeOrigem(e: SiteEvent) {
  if (e.utm_source) return e.utm_source;
  const origem = e.origem ?? "direto";
  if (origem === "direto") return "Direto ou sem origem";
  if (origem.includes("google")) return "Google";
  if (origem.includes("instagram")) return "Instagram";
  if (origem.includes("facebook") || origem.includes("fb.")) return "Facebook";
  if (origem.includes("awpsistemas")) return "Dentro do próprio site";
  return origem;
}

function Barras({ itens, vazio }: { itens: { nome: string; visitas: number }[]; vazio: string }) {
  if (itens.length === 0) return <p className="mt-4 text-sm text-slate-300">{vazio}</p>;
  const max = Math.max(1, ...itens.map((i) => i.visitas));
  const total = itens.reduce((soma, i) => soma + i.visitas, 0);
  return (
    <div className="mt-5 grid gap-3">
      {itens.slice(0, 8).map((item) => (
        <div key={item.nome} className="grid grid-cols-[130px_1fr_64px] items-center gap-3 text-sm">
          <span className="truncate font-bold">{item.nome}</span>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-cyan-400"
              style={{ width: `${(item.visitas / max) * 100}%` }}
            />
          </div>
          <span className="text-right font-bold">
            {item.visitas} · {Math.round((item.visitas / total) * 100)}%
          </span>
        </div>
      ))}
    </div>
  );
}


function ultimosMeses() {
  const meses: { valor: string; label: string }[] = [];
  const agora = new Date();
  for (let i = 0; i < 12; i++) {
    const data = new Date(agora.getFullYear(), agora.getMonth() - i, 1);
    const valor = `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, "0")}`;
    const label = data.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    meses.push({ valor, label: label.charAt(0).toUpperCase() + label.slice(1) });
  }
  return meses;
}


function GraficoLinha({
  dias,
  max,
  area,
}: {
  dias: { label: string; visitas: number; conversoes: number }[];
  max: number;
  area: boolean;
}) {
  const largura = 720;
  const altura = 220;
  const margem = 28;
  const passo = dias.length > 1 ? (largura - margem * 2) / (dias.length - 1) : 0;
  const ponto = (valor: number, i: number) =>
    `${margem + i * passo},${altura - margem - (valor / max) * (altura - margem * 2)}`;
  const linhaVisitas = dias.map((d, i) => ponto(d.visitas, i)).join(" ");
  const linhaConversoes = dias.map((d, i) => ponto(d.conversoes, i)).join(" ");
  const areaVisitas = `${margem},${altura - margem} ${linhaVisitas} ${margem + (dias.length - 1) * passo},${altura - margem}`;
  const areaConversoes = `${margem},${altura - margem} ${linhaConversoes} ${margem + (dias.length - 1) * passo},${altura - margem}`;
  return (
    <div className="mt-6">
      <svg viewBox={`0 0 ${largura} ${altura}`} className="w-full" role="img" aria-label="Gráfico de visitas e conversões">
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={margem}
            x2={largura - margem}
            y1={altura - margem - f * (altura - margem * 2)}
            y2={altura - margem - f * (altura - margem * 2)}
            stroke="rgba(255,255,255,0.08)"
            strokeDasharray="4 6"
          />
        ))}
        {area && <polygon points={areaVisitas} fill="rgba(34,211,238,0.18)" />}
        {area && <polygon points={areaConversoes} fill="rgba(52,211,153,0.18)" />}
        <polyline points={linhaVisitas} fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={linhaConversoes} fill="none" stroke="#34d399" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {dias.map((d, i) => (
          <g key={d.label}>
            <circle cx={margem + i * passo} cy={altura - margem - (d.visitas / max) * (altura - margem * 2)} r="4" fill="#22d3ee">
              <title>{`${d.label}: ${d.visitas} visitas`}</title>
            </circle>
            <circle cx={margem + i * passo} cy={altura - margem - (d.conversoes / max) * (altura - margem * 2)} r="4" fill="#34d399">
              <title>{`${d.label}: ${d.conversoes} conversões`}</title>
            </circle>
          </g>
        ))}
      </svg>
      <div className={`mt-1 flex ${dias.length > 14 ? "h-10 items-start" : ""}`}>
        {dias.map((dia) => (
          <span
            key={dia.label}
            className={`flex-1 whitespace-nowrap text-center font-bold text-slate-400 ${
              dias.length > 14 ? "-rotate-45 text-[9px]" : "text-[10px]"
            }`}
          >
            {dia.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function GraficoRosca({ itens }: { itens: [string, { visitas: number; conversoes: number }][] }) {
  const cores = ["#22d3ee", "#38bdf8", "#34d399", "#a78bfa", "#f472b6", "#fbbf24", "#60a5fa", "#2dd4bf", "#fb7185", "#94a3b8", "#e879f9"];
  const total = itens.reduce((soma, [, row]) => soma + row.visitas, 0);
  if (total === 0) {
    return <p className="mt-6 text-sm text-slate-300">Ainda sem visitas no período para montar a rosca.</p>;
  }
  let acumulado = 0;
  const raio = 80;
  const circunferencia = 2 * Math.PI * raio;
  return (
    <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
      <svg viewBox="0 0 220 220" className="h-56 w-56 shrink-0 -rotate-90" role="img" aria-label="Visitas por serviço">
        <circle cx="110" cy="110" r={raio} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="34" />
        {itens.map(([nome, row], i) => {
          const fracao = row.visitas / total;
          const inicio = acumulado;
          acumulado += fracao;
          return (
            <circle
              key={nome}
              cx="110"
              cy="110"
              r={raio}
              fill="none"
              stroke={cores[i % cores.length]}
              strokeWidth="34"
              strokeDasharray={`${fracao * circunferencia} ${circunferencia}`}
              strokeDashoffset={-inicio * circunferencia}
            >
              <title>{`${nome}: ${row.visitas} visitas`}</title>
            </circle>
          );
        })}
      </svg>
      <ul className="grid gap-2 text-sm">
        {itens.map(([nome, row], i) => (
          <li key={nome} className="flex items-center gap-2.5">
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: cores[i % cores.length] }}
            />
            <span className="font-bold">{nome}</span>
            <span className="text-slate-300">
              {row.visitas} visitas · {Math.round((row.visitas / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatarTelefone(telefone: string): string {
  const d = telefone.replace(/\D/g, "");
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return telefone;
}

