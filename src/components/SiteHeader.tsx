import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { services } from "../lib/services";
import { trackConversion, WHATSAPP } from "../lib/site";

const anchorItems = [
  { label: "A empresa", hash: "empresa" },
  { label: "Cases", hash: "cases" },
  { label: "Dúvidas", hash: "faq" },
  { label: "Contato", hash: "contato" },
];

export function SiteHeader() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    setDropdownOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!dropdownOpen && !mobileServicesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileServicesOpen(false);
      }
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target) &&
        mobileNavRef.current &&
        !mobileNavRef.current.contains(target)
      ) {
        setDropdownOpen(false);
        setMobileServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [dropdownOpen, mobileServicesOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan-400/15 bg-[#050d1f]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
        <Link to="/" hash="topo" className="flex items-center gap-3">
          <img src="/logo-v2.png" alt="AWP Systems" width={440} height={119} className="h-9 w-auto sm:h-11" />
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
              onClick={() => setDropdownOpen(true)}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              aria-controls="menu-servicos-desktop"
              className="flex items-center gap-1.5 transition hover:text-cyan-300"
            >
              Serviços
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
              />
            </button>
            {dropdownOpen && (
              <div id="menu-servicos-desktop" className="absolute top-full left-1/2 w-[30rem] -translate-x-1/2 pt-3">
                <div className="overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#071633] shadow-2xl shadow-black/50">
                  <div className="grid grid-flow-col grid-rows-5">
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
                            {service.title}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-slate-400">
                            {service.text}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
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
            onClick={() => trackConversion("whatsapp")}
            target="_blank"
            rel="noreferrer"
            className="btn-glow shine relative hidden overflow-hidden rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-2.5 text-sm font-bold text-[#050d1f] sm:inline-flex"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>

      {/* Menu superior no celular e no tablet, sem hambúrguer: barra com rolagem lateral e lista de serviços ao tocar em Serviços. */}
      <nav ref={mobileNavRef} className="border-t border-white/10 lg:hidden">
        <div className="flex items-center gap-5 overflow-x-auto px-4 text-sm font-medium whitespace-nowrap text-slate-300 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            aria-expanded={mobileServicesOpen}
            aria-haspopup="true"
            aria-controls="menu-servicos-celular"
            className="flex min-h-11 shrink-0 items-center gap-1.5 font-bold text-white"
          >
            Serviços
            <ChevronDown
              className={`h-4 w-4 text-cyan-300 transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
            />
          </button>
          {anchorItems.map((item) => (
            <Link key={item.hash} to="/" hash={item.hash} className="flex min-h-11 shrink-0 items-center transition hover:text-cyan-300">
              {item.label}
            </Link>
          ))}
        </div>
        {mobileServicesOpen && (
          <div id="menu-servicos-celular" className="max-h-[calc(100vh-9rem)] overflow-y-auto border-t border-white/10 bg-[#050d1f] px-4 py-3">
            <div className="grid gap-1">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to="/servicos/$slug"
                  params={{ slug: service.slug }}
                  className="flex min-h-11 items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-slate-300 transition hover:bg-cyan-400/10 hover:text-white"
                >
                  <service.icon className="h-4 w-4 shrink-0 text-cyan-300" />
                  {service.title}
                </Link>
              ))}
            </div>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-3 block rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-center text-sm font-bold text-[#050d1f]"
            >
              Falar no WhatsApp
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
