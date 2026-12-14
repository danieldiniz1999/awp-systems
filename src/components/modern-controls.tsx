import { useEffect, useRef, useState } from "react";
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Controles modernos no design vibe code, substituindo select e calendário
 * nativos do navegador em todo o projeto.
 */

export type ModernOption = { value: string; label: string };

export function ModernSelect({
  value,
  onChange,
  options,
  placeholder,
  variant = "dark",
  pill = false,
  ariaLabel,
}: {
  value: string;
  onChange: (value: string) => void;
  options: ModernOption[];
  placeholder: string;
  variant?: "dark" | "light";
  pill?: boolean;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const buttonClass =
    variant === "light"
      ? "border-white/30 bg-white font-semibold text-slate-900 hover:border-cyan-300 focus:ring-cyan-300/60"
      : pill && value
        ? "border-transparent bg-gradient-to-r from-sky-500 to-cyan-400 font-black text-[#050d1f]"
        : "border-white/15 bg-white/5 font-semibold text-white shadow-inner shadow-black/20 backdrop-blur hover:border-cyan-300/40 focus:ring-cyan-400/20";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={ariaLabel ?? placeholder}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between gap-2 border px-4 text-sm transition focus:outline-none focus:ring-4 ${
          pill ? "rounded-full py-2" : "rounded-2xl py-3"
        } ${buttonClass}`}
      >
        <span className="truncate">{selected?.label ?? placeholder}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute right-0 left-0 z-50 mt-2 max-h-72 min-w-52 overflow-y-auto rounded-3xl border border-cyan-300/20 bg-[#0a2540]/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
          {options.map((option) => {
            const active = option.value === value;
            return (
              <button
                key={option.value || "vazio"}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                  active
                    ? "bg-gradient-to-r from-sky-500 to-cyan-400 text-[#050d1f]"
                    : "text-slate-200 hover:bg-cyan-400/10 hover:text-white"
                }`}
              >
                <span className="truncate">{option.label}</span>
                {active && <Check className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ModernDate({
  value,
  onChange,
  ariaLabel,
}: {
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = value ? new Date(`${value}T12:00:00`) : new Date();
  const [view, setView] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1));

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toISOString().slice(0, 10);
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const monthLabel = view.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  function pick(day: number) {
    const data = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    onChange(data);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={ariaLabel ?? "Escolher data"}
        aria-expanded={open}
        onClick={() => {
          setView(new Date(selected.getFullYear(), selected.getMonth(), 1));
          setOpen(!open);
        }}
        className="flex w-full items-center justify-between gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white shadow-inner shadow-black/20 backdrop-blur transition hover:border-cyan-300/40 focus:outline-none focus:ring-4 focus:ring-cyan-400/20"
      >
        <span>{value ? selected.toLocaleDateString("pt-BR") : "Escolher data"}</span>
        <CalendarDays className="h-4 w-4 shrink-0 text-cyan-300" />
      </button>
      {open && (
        <div className="absolute right-0 left-0 z-50 mt-2 min-w-72 rounded-3xl border border-cyan-300/20 bg-[#0a2540]/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl sm:left-auto sm:w-80">
          <div className="flex items-center justify-between">
            <button
              type="button"
              aria-label="Mês anterior"
              onClick={() => setView(new Date(year, month - 1, 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition hover:bg-cyan-400/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <p className="text-sm font-black capitalize">{monthLabel}</p>
            <button
              type="button"
              aria-label="Próximo mês"
              onClick={() => setView(new Date(year, month + 1, 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition hover:bg-cyan-400/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-black text-slate-400">
            {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
              <span key={i} className="py-1">
                {d}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((day, i) => {
              if (!day) return <span key={i} />;
              const data = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const active = data === value;
              const isToday = data === today;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => pick(day)}
                  className={`flex h-9 items-center justify-center rounded-full text-sm font-bold transition ${
                    active
                      ? "bg-gradient-to-br from-sky-500 to-cyan-400 text-[#050d1f]"
                      : isToday
                        ? "border border-cyan-300/60 text-cyan-200 hover:bg-cyan-400/10"
                        : "text-slate-200 hover:bg-cyan-400/10 hover:text-white"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              onChange(today);
              setOpen(false);
            }}
            className="mt-4 w-full rounded-full border border-white/15 py-2.5 text-sm font-bold transition hover:bg-cyan-400/10"
          >
            Hoje
          </button>
        </div>
      )}
    </div>
  );
}
