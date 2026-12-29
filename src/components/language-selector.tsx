"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ExternalLink, Globe, RotateCcw } from "lucide-react";
import Dialog from "./dialog";
import {
  additionalLanguages,
  englishName,
  htmlLanguage,
  isRightToLeft,
  normalizeWidgetLanguage,
  translatedPageUrl,
  widgetLanguages,
} from "@/content/languages";

const consentKey = "sk-translation-enabled-v1";
const selectedKey = "sk-translation-language-v1";
const widgetId = "portfolio-translate-widget";
const scriptId = "portfolio-gtranslate";
const widgetSource = "https://cdn.gtranslate.net/widgets/latest/dropdown.js";

type WidgetStatus = "idle" | "loading" | "ready" | "error";
type WidgetWindow = Window & {
  gtranslateSettings?: {
    default_language: string;
    languages: string[];
    native_language_names: boolean;
    detect_browser_language: boolean;
    wrapper_selector: string;
  };
};

function savedValue(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function saveValue(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch { /* Translation still works for the current visit. */ }
}

function setPageLanguage(language: string) {
  document.documentElement.lang = htmlLanguage(language);
  document.documentElement.dir = isRightToLeft(language) ? "rtl" : "ltr";
  document.documentElement.dataset.siteTranslation = language;

}

export default function LanguageSelector({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const path = usePathname();
  const [enabled, setEnabled] = useState(false);
  const [status, setStatus] = useState<WidgetStatus>("idle");
  const [language, setLanguage] = useState("en");
  const [fallback, setFallback] = useState("or");
  const wrapper = useRef<HTMLDivElement>(null);

  // English remains the default, and no translation request is made until
  // a visitor enables the third-party widget.
  useEffect(() => {
    if (savedValue(consentKey) === "yes") setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !wrapper.current) return;
    const container = wrapper.current;
    let disposed = false;
    const remember = (value: string) => {
      const code = normalizeWidgetLanguage(value);
      if (!code) return;
      setLanguage(code);
      saveValue(selectedKey, code);
      setPageLanguage(code);
    };

    // The widget owns only the contents of its empty mount element. React
    // never renders or reconciles the injected language options.
    let restoreAttempted = false;
    const inspect = () => {
      if (disposed) return;
      const select = container.querySelector("select");
      if (!select || select.options.length < 2) return;
      select.setAttribute("aria-label", "Choose a translation language");
      select.setAttribute("translate", "no");
      setStatus("ready");
      if (!restoreAttempted) {
        restoreAttempted = true;
        // The provider may already have restored its preference. If not,
        // use its own native change event to restore a previous choice.
        const previous = normalizeWidgetLanguage(savedValue(selectedKey) ?? "");
        const existing = normalizeWidgetLanguage(select.value);
        if (previous && previous !== "en" && previous !== existing) {
          const option = Array.from(select.options).find(
            (item) => normalizeWidgetLanguage(item.value) === previous
          );
          if (option) {
            select.value = option.value;
            select.dispatchEvent(new Event("change", { bubbles: true }));
          }
        } else if (existing) {
          remember(existing);
        }
      }
    };

    const handleChange = (event: Event) => {
      if (event.target instanceof HTMLSelectElement) remember(event.target.value);
    };
    container.addEventListener("change", handleChange);
    const observer = new MutationObserver(inspect);
    observer.observe(container, { childList: true, subtree: true });

    setStatus("loading");
    (window as WidgetWindow).gtranslateSettings = {
      default_language: "en",
      languages: [...widgetLanguages],
      native_language_names: true,
      detect_browser_language: false,
      wrapper_selector: "#" + widgetId,
    };
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    const handleError = () => { if (!disposed) setStatus("error"); };
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = widgetSource;
      script.async = true;
      script.addEventListener("error", handleError);
      document.head.append(script);
    } else {
      script.addEventListener("error", handleError);
    }
    inspect();
    const timeout = window.setTimeout(() => {
      const select = container.querySelector("select");
      if (!disposed && (!select || select.options.length < 2)) setStatus("error");
    }, 15000);
    return () => {
      disposed = true;
      observer.disconnect();
      container.removeEventListener("change", handleChange);
      script?.removeEventListener("error", handleError);
      window.clearTimeout(timeout);
    };
  }, [enabled]);

  // Page-wide translators change the rendered DOM. In translated mode use
  // normal document navigation for internal links rather than reconciling
  // an externally translated page with an English React route.
  useEffect(() => {
    if (language === "en") return;
    const navigate = (event: MouseEvent) => {
      if (
        event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey ||
        !(event.target instanceof Element)
      ) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const destination = new URL(link.href, location.href);
      if (destination.origin !== location.origin || destination.pathname === location.pathname) return;
      event.preventDefault();
      event.stopPropagation();
      location.assign(destination.href);
    };
    document.addEventListener("click", navigate, true);
    return () => document.removeEventListener("click", navigate, true);
  }, [language]);

  const enable = () => {
    saveValue(consentKey, "yes");
    setEnabled(true);
  };
  const reset = () => {
    saveValue(consentKey, null);
    saveValue(selectedKey, null);
    // Reload the original English document without loading the translator.
    location.reload();
  };
  const alternateLanguages = enabled
    ? widgetLanguages.filter((code) => code !== "en").map((code) => [code, englishName(code)] as const)
    : [];

  return (
    <div translate="no" className="notranslate" dir="ltr">
      <Dialog title="Choose your language" open={open} onClose={onClose} className="language-dialog">
        <div className="language-body">
          <p className="muted">Read the portfolio in your preferred language. Machine translations may contain inaccuracies.</p>
          {!enabled && (
            <div className="language-section">
              <p>Enable automatic translation with GTranslate. Page text is sent to its translation service when you translate.</p>
              <button className="button primary" onClick={enable}>
                <Globe size={18} /> Enable translation
              </button>
            </div>
          )}
          <div className="language-section" hidden={!enabled}>
            <p className="language-label" id="translation-picker-label">Translate this website</p>
            {status === "loading" && <p className="muted" role="status">Loading translation options…</p>}
            <div id={widgetId} ref={wrapper} aria-labelledby="translation-picker-label" />
            {status === "error" && <p role="status">The translation widget is unavailable. Try the translated page option below, or return to English.</p>}
            {status === "ready" && <p className="muted language-note">Choose English in the selector to switch back. Your preference is remembered on this device.</p>}
          </div>
          <div className="language-section">
            <label className="language-label" htmlFor="more-translation-languages"> {status === "error" ? "Translate with Google" : "More languages"} </label>
            <p className="muted language-note">Open a translated copy of this page in a new tab. Navigation and interactive controls may be limited in the translated copy.</p>
            <select id="more-translation-languages" value={fallback} onChange={(event) => setFallback(event.target.value)}>
              <optgroup label="Additional languages">
                {additionalLanguages.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
              </optgroup>
              {alternateLanguages.length > 0 && <optgroup label="Alternative for widget languages">
                {alternateLanguages.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
              </optgroup>}
            </select>
            <a className="button secondary" href={translatedPageUrl(path, fallback)} target="_blank" rel="noopener noreferrer">
              Open translated page <ExternalLink size={16} />
            </a>
          </div>
          <p className="muted language-note">Original PDF files, video, images and code are not translated. Translation is optional; no account or API key is needed.</p>
          {enabled && <button className="button secondary" onClick={reset}><RotateCcw size={16} /> Disable translation and return to English</button>}
        </div>
      </Dialog>
    </div>
  );
}
