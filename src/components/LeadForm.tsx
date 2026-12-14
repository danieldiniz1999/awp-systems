import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { services } from "../lib/services";
import { insertRow } from "../lib/supabase";
import { trackConversion } from "../lib/site";
import { ModernSelect } from "./modern-controls";

/**
 * Formulário curto de contato (nome, telefone, segmento), alternativa ao
 * WhatsApp para quem está no caixa e não quer abrir o WhatsApp na hora.
 * O lead cai na tabela leads do Supabase e aparece no painel.
 */
export function LeadForm({ defaultSegmento }: { defaultSegmento?: string }) {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [segmento, setSegmento] = useState(defaultSegmento ?? "");
  const [empresa, setEmpresa] = useState("");
  const [cidade, setCidade] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [erro, setErro] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const digits = telefone.replace(/\D/g, "");
    if (nome.trim().length < 2) return setErro("Conta pra gente o seu nome.");
    if (digits.length < 10) return setErro("Confere o telefone com DDD, por favor.");
    if (!segmento) return setErro("Escolhe o segmento do seu negócio.");
    setErro("");
    setStatus("sending");
    try {
      const limpar = (valor: string, max: number) =>
        valor.replace(/[|\r\n]+/g, " ").trim().slice(0, max);
      const extras = [
        empresa.trim() && `Empresa: ${limpar(empresa, 80)}`,
        cidade.trim() && `Cidade: ${limpar(cidade, 60)}`,
        mensagem.trim() && `Mensagem: ${limpar(mensagem, 300)}`,
      ].filter(Boolean);
      await insertRow("leads", {
        nome: nome.trim(),
        telefone: digits,
        segmento,
        origem: [window.location.pathname, ...extras].join(" | "),
      });
      trackConversion("formulario", segmento);
      setStatus("done");
    } catch {
      setStatus("error");
      setErro("Não conseguimos enviar agora. Chama no WhatsApp que a gente responde por lá.");
    }
  }

  if (status === "done") {
    return (
      <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-white/25 bg-white/10 p-6 text-center backdrop-blur sm:p-8">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-300" />
        <h3 className="mt-4 text-xl font-black">Recebido, {nome.trim().split(" ")[0]}!</h3>
        <p className="mt-2 text-sm leading-relaxed text-cyan-50">
          A equipe da AWP Systems vai te chamar no telefone que você deixou. Se preferir
          adiantar, o botão do WhatsApp está logo acima.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-white/30 bg-white px-4 py-3 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/60";

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto mt-8 max-w-xl rounded-3xl border border-white/25 bg-white/10 p-6 text-left backdrop-blur sm:p-8"
    >
      <h3 className="text-center text-xl font-black">Prefere que a gente te chame?</h3>
      <p className="mt-2 text-center text-sm leading-relaxed text-cyan-50">
        Deixa seus dados rapidinho. A equipe da AWP Systems entra em contato com você.
      </p>
      <div className="mt-5 grid gap-3">
        <label className="grid gap-1.5 text-sm font-bold">
          Nome
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome"
            autoComplete="name"
            className={inputClass}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-bold">
          Telefone com DDD
          <input
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(62) 99999-9999"
            inputMode="tel"
            autoComplete="tel"
            className={inputClass}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-bold">
          Segmento
          <ModernSelect
            variant="light"
            value={segmento}
            onChange={setSegmento}
            placeholder="Escolha o segmento"
            ariaLabel="Segmento"
            options={[
              ...services.map((service) => ({ value: service.title, label: service.title })),
              { value: "Outro segmento", label: "Outro segmento" },
            ]}
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-bold">
            Nome da empresa
            <input
              value={empresa}
              onChange={(e) => setEmpresa(e.target.value)}
              placeholder="Seu negócio"
              autoComplete="organization"
              className={inputClass}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-bold">
            Cidade
            <input
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              placeholder="Sua cidade"
              autoComplete="address-level2"
              className={inputClass}
            />
          </label>
        </div>
        <label className="grid gap-1.5 text-sm font-bold">
          O que você precisa? <span className="font-normal text-cyan-100">(opcional)</span>
          <textarea
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            placeholder="Conta rapidinho o que você procura"
            rows={2}
            maxLength={300}
            className={`${inputClass} resize-none`}
          />
        </label>
      </div>
      {erro && <p className="mt-3 text-center text-sm font-bold text-amber-200">{erro}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-glow shine relative mt-5 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-7 py-3.5 text-sm font-black text-[#050d1f] transition hover:brightness-110 disabled:opacity-60 sm:text-base"
      >
        <Send className="h-5 w-5" />
        {status === "sending" ? "Enviando..." : "Quero que me chamem"}
      </button>
    </form>
  );
}
