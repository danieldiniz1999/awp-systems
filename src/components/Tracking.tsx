import { useEffect, useRef, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { fetchConfig, hasPanelSession, insertRow, type SiteConfig } from "../lib/supabase";
import { getService } from "../lib/services";

/**
 * Analytics do site: registra a visita no banco próprio (painel) e carrega
 * o pixel do Meta e a tag do Google com os IDs que o dono colar no painel.
 * Sem ID configurado, nada de terceiros carrega.
 */
export function Tracking() {
  const location = useLocation();
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const loaded = useRef(false);

  useEffect(() => {
    void fetchConfig().then(setConfig);
  }, []);

  useEffect(() => {
    if (!config || loaded.current) return;
    loaded.current = true;
    if (config.meta_pixel_id) loadMetaPixel(config.meta_pixel_id);
    if (config.google_tag_id) loadGoogleTag(config.google_tag_id);
  }, [config]);

  useEffect(() => {
    const pagina = location.pathname;
    if (pagina.startsWith("/painel") || hasPanelSession()) return;
    const slug = pagina.match(/^\/servicos\/([^/]+)/)?.[1];
    const servico = slug ? (getService(slug)?.title ?? null) : null;
    const params = new URLSearchParams(window.location.search);
    let origem = "direto";
    try {
      if (document.referrer) origem = new URL(document.referrer).hostname.replace(/^www\./, "");
    } catch {
      origem = "direto";
    }
    void insertRow("events", {
      tipo: "visita",
      pagina,
      servico,
      origem,
      dispositivo: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "celular" : "computador",
      utm_source: params.get("utm_source"),
      utm_medium: params.get("utm_medium"),
      utm_campaign: params.get("utm_campaign"),
    }).catch(() => {});
    window.fbq?.("track", "PageView");
    window.gtag?.("event", "page_view", { page_path: pagina });
  }, [location.pathname]);

  return null;
}

type Fbq = ((...args: unknown[]) => void) & {
  queue?: unknown[][];
  loaded?: boolean;
  version?: string;
};

function loadMetaPixel(pixelId: string) {
  if (window.fbq) return;
  const fbq: Fbq = (...args: unknown[]) => {
    (fbq.queue ??= []).push(args);
  };
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  fbq("init", pixelId);
  fbq("track", "PageView");
}

function loadGoogleTag(tagId: string) {
  if (window.gtag) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`;
  document.head.appendChild(script);
  const dataLayer: unknown[][] = [];
  (window as { dataLayer?: unknown[][] }).dataLayer = dataLayer;
  window.gtag = (...args: unknown[]) => {
    dataLayer.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", tagId);
}
