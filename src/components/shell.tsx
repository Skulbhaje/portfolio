"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useMemo, useRef, type ReactNode } from "react";
import {
  Accessibility,
  ArrowUp,
  Check,
  Command,
  Download,
  Menu,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
  Mail,
  RotateCcw,
  Globe,
  Monitor,
  ChevronRight,
} from "lucide-react";
import { nav } from "@/content/navigation";
import { learningResources, resourceRoute } from "@/content/resources";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { articles } from "@/content/articles";
import { themes, accents, defaults, type Prefs } from "@/lib/themes";
import { playSound } from "@/lib/audio";
import Dialog from "./dialog";
import LanguageSelector from "./language-selector";

function applyPrefs(p: Prefs) {
  const root = document.documentElement;
  const actual =
    p.theme === "system"
      ? matchMedia("(prefers-color-scheme: dark)").matches
        ? "plum"
        : "lavender"
      : p.theme;
  root.dataset.theme = actual;
  root.dataset.size = p.size;
  root.dataset.contrast = p.contrast;
  root.dataset.motion = p.motion;
  root.dataset.readable = String(p.font);
  root.dataset.underline = String(p.underline);
  root.dataset.spacing = String(p.spacing);
  root.dataset.cursor = String(p.cursor);
  const theme = themes.find((t) => t.id === actual) ?? themes[1];
  const a = accents.find((a) => a.name === p.accent);
  if (a)
    root.style.setProperty(
      "--accent",
      themes.indexOf(theme) >= 6 ? a.dark : a.light,
    );
  else root.style.removeProperty("--accent");
}
export default function Shell({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(defaults),
    [ready, setReady] = useState(false),
    [active, setActive] = useState<"theme" | "settings" | "command" | "language" | null>(
      null,
    ),
    [menu, setMenu] = useState(false),
    [scroll, setScroll] = useState(0),
    [toast, setToast] = useState("");
  const router = useRouter(),
    path = usePathname();
  const notifyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("sk-prefs-v1");
      if (raw) setPrefs({ ...defaults, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    applyPrefs(prefs);
    try {
      localStorage.setItem("sk-prefs-v1", JSON.stringify(prefs));
    } catch {}
    const m = matchMedia("(prefers-color-scheme: dark)");
    const change = () => applyPrefs(prefs);
    m.addEventListener("change", change);
    return () => m.removeEventListener("change", change);
  }, [prefs, ready]);
  useEffect(() => {
    const update = () =>
      setScroll(
        window.scrollY /
          Math.max(1, document.documentElement.scrollHeight - innerHeight),
      );
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);
  useEffect(() => {
    setActive(null);
    setMenu(false);
  }, [path]);
  const update = (v: Partial<Prefs>) => {
    setPrefs((p) => ({ ...p, ...v }));
    playSound("click", v.sound ?? prefs.sound);
  };
  const showToast = (message: string) => {
    setToast(message);
    if (notifyTimer.current) clearTimeout(notifyTimer.current);
    notifyTimer.current = setTimeout(() => setToast(""), 2500);
  };
  const open = (v: typeof active) => {
    setActive(v);
    playSound("open", prefs.sound);
  };
  const go = (href: string) => {
    setActive(null);
    setMenu(false);
    const translated = document.documentElement.dataset.siteTranslation;
    if (translated && translated !== "en") {
      window.location.assign((process.env.NEXT_PUBLIC_BASE_PATH || "") + href);
    } else {
      router.push(href);
    }
    playSound("click", prefs.sound);
  };
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.key === "Escape") {
        setActive(null);
        setMenu(false);
        return;
      }
      if (
        target.matches("input,textarea,select,[contenteditable=true]") &&
        !(e.ctrlKey || e.metaKey)
      )
        return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("command");
      } else if ((e.ctrlKey || e.metaKey) && e.key === ",") {
        e.preventDefault();
        open("settings");
      } else if (e.altKey && !e.ctrlKey && !e.metaKey) {
        if (e.key.toLowerCase() === "t") {
          e.preventDefault();
          open("theme");
        } else if (e.key.toLowerCase() === "s") {
          e.preventDefault();
          update({ sound: !prefs.sound });
        } else if (/^[1-7]$/.test(e.key)) {
          e.preventDefault();
          go(["/", ...nav.map((n) => n.href)][Number(e.key) - 1]);
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prefs, router]);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast("Email copied");
      playSound("success", prefs.sound);
    } catch {
      showToast("Email: " + profile.email);
    }
  };
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <div
        className="reading-progress"
        style={{ width: Math.min(100, scroll * 100) + "%" }}
      />
      <header className="header">
        <div className="nav-wrap">
          <Link
            href="/"
            className="wordmark"
            aria-label="Shailendra Kulbhaje home"
            onClick={() => playSound("click", prefs.sound)}
          >
            <img
              className="header-portrait"
              src={profile.portrait}
              alt=""
              width="39"
              height="39"
            />
            <span className="wordmark-name">
              Shailendra<span>.dev</span>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={path === n.href ? "page" : undefined}
                onClick={() => playSound("click", prefs.sound)}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header-tools">
            <button
              className="search-trigger"
              onClick={() => open("command")}
              aria-label="Open command palette"
            >
              <Search size={18} />
              <kbd>Ctrl K</kbd>
            </button>
            <button
              className="icon-button sound-button"
              onClick={() => update({ sound: !prefs.sound })}
              aria-label={
                prefs.sound
                  ? "Mute interface sounds"
                  : "Enable interface sounds"
              }
              aria-pressed={prefs.sound}
            >
              {prefs.sound ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </button>
            <button
              className="icon-button"
              onClick={() => open("theme")}
              aria-label="Choose theme"
            >
              <Moon size={19} />
            </button>
            <button
              className="icon-button accessibility-header"
              onClick={() => open("settings")}
              aria-label="Display and accessibility settings"
            >
              <Accessibility size={19} />
            </button>
            <button
              className="icon-button language-trigger notranslate"
              translate="no"
              onClick={() => open("language")}
              aria-label="Change language"
              aria-haspopup="dialog"
              aria-expanded={active === "language"}
              title="Change language"
            >
              <Globe size={19} />
            </button>
            <Link
              className="header-cv"
              href="/resume/"
              aria-label="View résumé"
            >
              <Download size={17} /> CV
            </Link>
            <button
              className="icon-button mobile-menu-button"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <Link href="/" onClick={() => setMenu(false)}>
              Home
            </Link>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setMenu(false)}>
                {n.label}
              </Link>
            ))}
            <Link href="/resume/" onClick={() => setMenu(false)}>
              Résumé
            </Link>
          </nav>
        )}
      </header>
      <main id="main">{children}</main>
      <Footer copyEmail={copyEmail} />
      <button
        className="floating-access"
        onClick={() => open("settings")}
        aria-label="Open accessibility settings"
      >
        <Accessibility size={24} />
      </button>
      {scroll > 0.13 && (
        <button
          className="back-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: prefs.motion === "reduced" ? "instant" : "smooth",
            })
          }
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </button>
      )}
      <Dialog
        title="Make it yours"
        open={active === "theme"}
        onClose={() => setActive(null)}
        className="theme-dialog"
      >
        <ThemeGrid prefs={prefs} update={update} />
        <div className="dialog-footer">
          <span className="muted">Preferences are saved on this device.</span>
          <button className="button primary" onClick={() => setActive(null)}>
            Done
          </button>
        </div>
      </Dialog>
      <Dialog
        title="Display & accessibility"
        open={active === "settings"}
        onClose={() => setActive(null)}
        className="settings-dialog"
      >
        <Settings prefs={prefs} update={update} />
        <div className="dialog-footer">
          <button
            className="button secondary"
            onClick={() => {
              setPrefs(defaults);
              showToast("Preferences reset");
            }}
          >
            <RotateCcw size={16} /> Reset all
          </button>
          <button className="button primary" onClick={() => setActive(null)}>
            Done
          </button>
        </div>
      </Dialog>
      <LanguageSelector
        open={active === "language"}
        onClose={() => setActive(null)}
      />
      <CommandDialog
        open={active === "command"}
        onClose={() => setActive(null)}
        go={go}
        prefs={prefs}
        update={update}
        openSettings={() => open("settings")}
        copyEmail={copyEmail}
      />
      <div className="global-toast" role="status">
        {toast && (
          <>
            <Check size={17} />
            {toast}
          </>
        )}
      </div>
    </>
  );
}
function ThemeGrid({
  prefs,
  update,
}: {
  prefs: Prefs;
  update: (v: Partial<Prefs>) => void;
}) {
  return (
    <div className="theme-body">
      <div className="theme-grid">
        {themes.map((t) => (
          <button
            key={t.id}
            className={
              "theme-option " + (prefs.theme === t.id ? "selected" : "")
            }
            aria-pressed={prefs.theme === t.id}
            onClick={() => update({ theme: t.id })}
          >
            <div
              className="theme-thumb"
              style={{ background: t.bg, color: t.ink }}
            >
              <div style={{ background: t.surface }}>
                <i style={{ background: t.ink }} />
                <i style={{ background: t.accent }} />
                <i style={{ background: t.accent }} />
              </div>
              <span style={{ background: t.accent }} />
              {prefs.theme === t.id && <Check size={16} />}
            </div>
            <strong>{t.name}</strong>
            <small>{t.description}</small>
          </button>
        ))}
      </div>
      <h3>Accent color</h3>
      <div className="accent-options">
        <button
          className={prefs.accent === "default" ? "selected" : ""}
          aria-label="Theme default accent"
          aria-pressed={prefs.accent === "default"}
          onClick={() => update({ accent: "default" })}
        >
          <Monitor size={18} />
        </button>
        {accents.map((a) => (
          <button
            key={a.name}
            className={prefs.accent === a.name ? "selected" : ""}
            style={{ background: a.light, color: "white" }}
            aria-label={a.name}
            aria-pressed={prefs.accent === a.name}
            onClick={() => update({ accent: a.name })}
          >
            {prefs.accent === a.name && <Check size={19} />}
          </button>
        ))}
      </div>
    </div>
  );
}
function Seg({
  values,
  value,
  onChange,
}: {
  values: readonly string[];
  value: string;
  onChange: (s: string) => void;
}) {
  return (
    <div className="segmented">
      {values.map((v) => (
        <button
          key={v}
          aria-pressed={value === v}
          className={v === value ? "selected" : ""}
          onClick={() => onChange(v)}
        >
          {v[0].toUpperCase() + v.slice(1)}
        </button>
      ))}
    </div>
  );
}
function Toggle({
  label,
  desc,
  checked,
  onChange,
}: {
  label: string;
  desc?: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      className="toggle-row"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
    >
      <span>
        <strong>{label}</strong>
        {desc && <small>{desc}</small>}
      </span>
      <span className={"switch " + (checked ? "on" : "")}>
        <i />
      </span>
    </button>
  );
}
function Settings({
  prefs,
  update,
}: {
  prefs: Prefs;
  update: (v: Partial<Prefs>) => void;
}) {
  const [tab, setTab] = useState("Appearance");
  const presets = [
    {
      name: "Low vision",
      value: { size: "x-large", font: true, underline: true },
    },
    { name: "Dyslexia-friendly", value: { font: true, spacing: true } },
    { name: "Motion sensitive", value: { motion: "reduced" } },
    { name: "High contrast", value: { contrast: "yellow", underline: true } },
  ];
  return (
    <>
      <div className="settings-tabs">
        {["Appearance", "Access", "General", "Keys"].map((t) => (
          <button
            key={t}
            className={tab === t ? "selected" : ""}
            onClick={() => setTab(t)}
            aria-pressed={tab === t}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="settings-content">
        {tab === "Appearance" && (
          <>
            <ThemeGrid prefs={prefs} update={update} />
            <h3>Text size</h3>
            <Seg
              values={["small", "normal", "large", "x-large"]}
              value={prefs.size}
              onChange={(s) => update({ size: s })}
            />
          </>
        )}
        {tab === "Access" && (
          <>
            <h3>Quick presets</h3>
            <div className="preset-grid">
              {presets.map((p) => (
                <button
                  className="button secondary"
                  key={p.name}
                  onClick={() => update(p.value)}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <h3>Contrast</h3>
            <Seg
              values={["normal", "yellow", "grayscale", "invert"]}
              value={prefs.contrast}
              onChange={(s) => update({ contrast: s })}
            />
            <h3>Motion</h3>
            <Seg
              values={["system", "full", "reduced"]}
              value={prefs.motion}
              onChange={(s) => update({ motion: s })}
            />
            <h3>Reading aids</h3>
            <Toggle
              label="Readable font"
              desc="Atkinson Hyperlegible"
              checked={prefs.font}
              onChange={() => update({ font: !prefs.font })}
            />
            <Toggle
              label="Highlight links"
              checked={prefs.underline}
              onChange={() => update({ underline: !prefs.underline })}
            />
            <Toggle
              label="Wide spacing"
              checked={prefs.spacing}
              onChange={() => update({ spacing: !prefs.spacing })}
            />
            <Toggle
              label="Large cursor"
              checked={prefs.cursor}
              onChange={() => update({ cursor: !prefs.cursor })}
            />
          </>
        )}
        {tab === "General" && (
          <>
            <h3>Interface sound</h3>
            <Toggle
              label="Soft UI sounds"
              desc="Original, synthesized clicks and chimes."
              checked={prefs.sound}
              onChange={() => update({ sound: !prefs.sound })}
            />
            <h3>Language</h3>
            <p className="muted">
              This portfolio is currently in English. Content can be extended
              using the separate content modules.
            </p>
          </>
        )}
        {tab === "Keys" && (
          <div className="key-list">
            {[
              ["Command palette", "Ctrl / Cmd + K"],
              ["Accessibility settings", "Ctrl / Cmd + ,"],
              ["Choose theme", "Alt + T"],
              ["Interface sound", "Alt + S"],
              ["Jump to page", "Alt + 1–7"],
              ["Close dialog", "Esc"],
            ].map(([label, key]) => (
              <div key={label}>
                <span>{label}</span>
                <kbd>{key}</kbd>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
function CommandDialog({
  open,
  onClose,
  go,
  prefs,
  update,
  openSettings,
  copyEmail,
}: {
  open: boolean;
  onClose: () => void;
  go: (href: string) => void;
  prefs: Prefs;
  update: (v: Partial<Prefs>) => void;
  openSettings: () => void;
  copyEmail: () => void;
}) {
  const [q, setQ] = useState(""),
    [index, setIndex] = useState(0);
  const entries = useMemo(
    () => [
      { label: "Home", group: "Page", action: () => go("/") },
      ...nav.map((n) => ({
        label: n.label,
        group: "Page",
        action: () => go(n.href),
      })),
      ...projects.map((p) => ({
        label: p.title,
        group: "Project",
        action: () => go("/work/#" + p.id),
      })),
      ...articles.map((a) => ({
        label: a.title,
        group: "Article",
        action: () => go("/blog/" + a.slug + "/"),
      })),
      {
        label: "Learning resources",
        group: "Page",
        action: () => go("/learning/resources/"),
      },
      ...learningResources.map((resource) => ({
        label: resource.title,
        group: "Learning PDF",
        action: () => go(resourceRoute(resource)),
      })),
      ...themes.map((t) => ({
        label: t.name,
        group: "Theme",
        action: () => {
          update({ theme: t.id });
          onClose();
        },
      })),
      {
        label: "Toggle interface sounds",
        group: "Action",
        action: () => {
          update({ sound: !prefs.sound });
          onClose();
        },
      },
      {
        label: "Accessibility settings",
        group: "Action",
        action: openSettings,
      },
      {
        label: "Copy email address",
        group: "Action",
        action: () => {
          copyEmail();
          onClose();
        },
      },
      { label: "View résumé", group: "Page", action: () => go("/resume/") },
    ],
    [prefs.sound, go, update, onClose, openSettings, copyEmail],
  );
  const filtered = entries.filter((e) =>
    (e.label + " " + e.group).toLowerCase().includes(q.toLowerCase()),
  );
  useEffect(() => {
    if (open) {
      setQ("");
      setIndex(0);
    }
  }, [open]);
  useEffect(() => {
    setIndex(0);
  }, [q]);
  useEffect(() => {
    if (open)
      document
        .querySelector(".command-result.active")
        ?.scrollIntoView({ block: "nearest" });
  }, [index, open]);
  return (
    <Dialog
      title="Search portfolio"
      open={open}
      onClose={onClose}
      className="command-dialog"
    >
      <div className="command-search">
        <Search size={22} />
        <input
          autoFocus
          placeholder="Find pages, projects, articles, themes…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setIndex((i) => Math.min(filtered.length - 1, i + 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setIndex((i) => Math.max(0, i - 1));
            }
            if (e.key === "Enter") {
              e.preventDefault();
              filtered[index]?.action();
            }
          }}
          aria-label="Search commands"
        />
      </div>
      <div className="command-results">
        {filtered.length ? (
          filtered.map((e, i) => (
            <button
              key={e.group + e.label}
              className={"command-result " + (i === index ? "active" : "")}
              onMouseEnter={() => setIndex(i)}
              onClick={e.action}
            >
              <span>{e.label}</span>
              <small>{e.group}</small>
              <ChevronRight size={16} />
            </button>
          ))
        ) : (
          <p className="muted">No results. Try a different search.</p>
        )}
      </div>
      <div className="dialog-footer">
        <span className="muted">↑ ↓ Navigate · Enter Open · Esc Close</span>
      </div>
    </Dialog>
  );
}
function Footer({ copyEmail }: { copyEmail: () => void }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link href="/" className="wordmark">
            <span className="logo-mark">
              sk<span>.</span>
            </span>
            <span className="wordmark-name">
              shailendra<span>.dev</span>
            </span>
          </Link>
          <p>
            {profile.role}
            <br />
            {profile.specialization}
          </p>
          <span className="availability">
            <i /> Open to opportunities
          </span>
        </div>
        <div>
          <h3>Explore</h3>
          {nav.slice(0, 4).map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Career</h3>
          <Link href="/hire/">Hire me</Link>
          <Link href="/resume/">Résumé</Link>
          <Link href="/about/#skills">Skills</Link>
          <Link href="/learning/">Learning</Link>
          <Link href="/learning/resources/">Learning resources</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <button className="text-button" onClick={copyEmail}>
            Copy email
          </button>
          <a href={"tel:" + profile.phone.replaceAll(" ", "")}>
            {profile.phone}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span>{profile.location}</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Shailendra Kulbhaje</span>
        <span>Built with Next.js · Accessible by design</span>
      </div>
    </footer>
  );
}
