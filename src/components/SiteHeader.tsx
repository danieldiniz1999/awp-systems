import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { services } from "../lib/services";
import { WHATSAPP } from "../lib/site";

const anchorItems = [
  { label: "Como funciona", hash: "como-funciona" },
  { label: "Depoimentos", hash: "depoimentos" },
  { label: "Dúvidas", hash: "faq" },
  { label: "Contato", hash: "contato" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setDropdownOpen(false);
    setMenuOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [dropdownOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan-400/15 bg-[#050d1f]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
        <Link to="/" hash="topo" className="flex items-center gap-3">
          <img src="/logo-v2.png" alt="AWP Systems" className="h-9 w-auto sm:h-11" />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 lg:flex">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              className="flex items-center gap-1.5 transition hover:text-cyan-300"
            >
              Serviços
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
              />
            </button>
            {dropdownOpen && (
              <div className="absolute top-full left-1/2 w-[26rem] -translate-x-1/2 pt-3">
                <div className="overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#071633] shadow-2xl shadow-black/50">
                  <div className="grid grid-cols-2">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        to="/servicos/$slug"
                        params={{ slug: service.slug }}
                        className="group flex items-start gap-3 px-4 py-3.5 transition hover:bg-cyan-400/10"
                      >
                        <span className="mt-0.5 inline-flex shrink-0 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-400 p-2 text-[#050d1f]">
                          <service.icon className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-sm leading-tight font-bold text-white group-hover:text-cyan-200">
                            {service.shortTitle}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-slate-400">
                            {service.text}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/"
                    hash="servicos"
                    className="block border-t border-white/10 px-4 py-3 text-center text-sm font-bold text-cyan-300 transition hover:bg-cyan-400/10"
                  >
                    Ver todos os serviços
                  </Link>
                </div>
              </div>
            )}
          </div>
          {anchorItems.map((item) => (
            <Link key={item.hash} to="/" hash={item.hash} className="transition hover:text-cyan-300">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="btn-glow shine relative hidden overflow-hidden rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-2.5 text-sm font-bold text-[#050d1f] sm:inline-flex"
          >
            Falar no WhatsApp
          </a>
          <button
            className="rounded-lg border border-white/15 p-2 text-white lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-[#050d1f] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-base font-medium">
            <div className="rounded-2xl border border-white/10">
              <button
                type="button"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between px-4 py-3 text-left font-bold"
              >
                Serviços
                <ChevronDown
                  className={`h-5 w-5 text-cyan-300 transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="flex flex-col gap-1 border-t border-white/10 px-4 py-3">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      to="/servicos/$slug"
                      params={{ slug: service.slug }}
                      className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-slate-300 transition hover:bg-cyan-400/10 hover:text-white"
                    >
                      <service.icon className="h-4 w-4 shrink-0 text-cyan-300" />
                      {service.shortTitle}
                    </Link>
                  ))}
                  <Link
                    to="/"
                    hash="servicos"
                    className="mt-1 rounded-xl px-2 py-2.5 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400/10"
                  >
                    Ver todos os serviços
                  </Link>
                </div>
              )}
            </div>
            {anchorItems.map((item) => (
              <Link key={item.hash} to="/" hash={item.hash} className="px-2 py-1">
                {item.label}
              </Link>
            ))}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-center font-bold text-[#050d1f]"
            >
              Falar no WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
