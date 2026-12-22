"use client";
import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Radio,
  ShoppingBag,
  Clapperboard,
  UsersRound,
  Sun,
  Moon,
  CheckCircle2,
  Sparkles,
  Play,
  Pause,
  Home as HomeIcon,
  Briefcase,
  Building2,
  BookOpen,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Volume2,
} from "lucide-react";
import {
  services,
  groups,
  team,
  stats,
  partners,
  jobs,
  stories,
  pages,
  showreel,
  highlights,
  workflows,
  faqs,
  company,
} from "./data";

export function Action({
  href,
  children,
  alt = false,
}: {
  href: string;
  children: React.ReactNode;
  alt?: boolean;
}) {
  return (
    <Link className={"btn " + (alt ? "alt" : "")} href={href}>
      {children}
      <ArrowUpRight size={18} />
    </Link>
  );
}

const menu = [
  ["Tentang", "tentang", "tim"],
  [
    "Bisnis",
    "bisnis",
    "bisnis/solusi",
    ...services.map((s) => "bisnis/" + s.slug),
  ],
  ["Jaringan", "agency", "agency/fames", "agency/tema", "jsc", "mitra"],
  ["Karya", "karya", ...(stories.length ? ["cerita"] : [])],
  ["Wawasan", "wawasan"],
  ["Karier", "karier"],
  ["Kontak", "kontak", "bantuan"],
];

const menuIcons: Record<string, typeof Building2> = {
  Tentang: Building2,
  Bisnis: Briefcase,
  Jaringan: Radio,
  Karya: Sparkles,
  Wawasan: BookOpen,
  Karier: UsersRound,
  Kontak: Headphones,
};

function Logo({ forceDark = false }: { forceDark?: boolean }) {
  return (
    <Link className="logo" aria-label="JEF Group beranda" href="/">
      {forceDark ? (
        <img
          className="logo-img"
          src="/images/logo-jef-gold-white.png"
          alt="JEF Group, Juara Entertainment Film"
        />
      ) : (
        <>
          <img
            className="logo-img logo-dark"
            src="/images/logo-jef-gold-white.png"
            alt="JEF Group, Juara Entertainment Film"
          />
          <img
            className="logo-img logo-light"
            src="/images/logo-jef-gold-black.png"
            alt="JEF Group, Juara Entertainment Film"
          />
        </>
      )}
    </Link>
  );
}

function useThemeState() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const sync = () => {
      setTheme(
        document.documentElement.dataset.theme === "light" ? "light" : "dark",
      );
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => obs.disconnect();
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("jef-theme", next);
    } catch {
      // Ignore storage errors in private mode
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", next === "dark" ? "#07070b" : "#f8f9fc");
    }
  }

  return { theme, toggleTheme };
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeState();
  return (
    <button
      type="button"
      className="theme-btn"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
      }
      title={theme === "dark" ? "Mode Terang" : "Mode Gelap"}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function Header() {
  const [opened, set] = useState(""),
    [drawerOpen, setDrawerOpen] = useState(false),
    [drawerGroup, setDrawerGroup] = useState("Tentang"),
    path = usePathname(),
    ref = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    { theme, toggleTheme } = useThemeState();

  function close() {
    set("");
    setDrawerOpen(false);
  }

  useEffect(() => {
    close();
  }, [path]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        trigger.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  useEffect(() => {
    function click(e: Event) {
      if (!ref.current?.contains(e.target as Node)) set("");
    }
    document.addEventListener("pointerdown", click);
    return () => document.removeEventListener("pointerdown", click);
  }, []);

  const isJscSubsite =
    path === "/jsc" || path.startsWith("/jsc/") || path === "/bisnis/mcn-tap";
  if (isJscSubsite) return null;

  return (
    <>
      <header
        ref={ref}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            ref.current
              ?.querySelector<HTMLButtonElement>(
                "nav button[aria-expanded=true]",
              )
              ?.focus();
            set("");
          }
        }}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) close();
        }}
      >
        <div className="wrap bar">
          <Logo />
          <nav aria-label="Utama">
            {menu.map(([name, url, ...rest]) => (
              <div
                key={url}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) set("");
                }}
              >
                {rest.length ? (
                  <>
                    <button
                      aria-expanded={opened === name}
                      onClick={() => set(opened === name ? "" : name)}
                    >
                      {name}
                      <ChevronDown size={14} />
                    </button>
                    {opened === name && (
                      <aside>
                        {[url, ...rest].map((v) => (
                          <Link key={v} href={"/" + v}>
                            {pages[v]}
                          </Link>
                        ))}
                      </aside>
                    )}
                  </>
                ) : (
                  <Link href={"/" + url}>{name}</Link>
                )}
              </div>
            ))}
          </nav>
          <div className="header-right">
            <ThemeToggle />
            <Link className="btn" href="/gabung">
              Gabung <span>Kreator</span>
              <ArrowUpRight size={17} />
            </Link>
            <button
              type="button"
              className="mobile"
              aria-label={drawerOpen ? "Tutup menu" : "Buka menu"}
              ref={trigger}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(!drawerOpen)}
            >
              {drawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Modern Mobile App Sidebar Drawer */}
      <div
        className={"drawer-backdrop" + (drawerOpen ? " open" : "")}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />
      <aside
        className={"mobile-drawer" + (drawerOpen ? " open" : "")}
        aria-label="Menu navigasi mobile"
        aria-hidden={!drawerOpen}
      >
        <div className="drawer-head">
          <Logo />
          <button
            type="button"
            className="drawer-close"
            aria-label="Tutup sidebar"
            onClick={() => setDrawerOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-app-bar">
          <div className="drawer-live-chip">
            <span className="live-dot" aria-hidden="true" />
            TikTok LIVE Ecosystem
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={theme === "light"}
            aria-label={
              theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
            }
            className={"theme-switch" + (theme === "light" ? " is-light" : "")}
            onClick={toggleTheme}
          >
            <span className="switch-ico moon" aria-hidden="true">
              <Moon size={12} />
            </span>
            <span className="switch-ico sun" aria-hidden="true">
              <Sun size={12} />
            </span>
            <span className="switch-thumb" aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-scroll">
          <Link
            href="/"
            className={"drawer-item-single" + (path === "/" ? " active" : "")}
            onClick={close}
          >
            <span className="drawer-icon">
              <HomeIcon size={17} />
            </span>
            <span>Beranda</span>
          </Link>

          {menu.map(([name, url, ...rest]) => {
            const Icon = menuIcons[name] || Sparkles;
            const isOpen = drawerGroup === name;
            const isDirectActive = path === "/" + url;
            return rest.length ? (
              <div
                key={url}
                className={"drawer-group" + (isOpen ? " open" : "")}
              >
                <button
                  type="button"
                  className="drawer-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setDrawerGroup(isOpen ? "" : name)}
                >
                  <span className="drawer-icon">
                    <Icon size={17} />
                  </span>
                  <span className="drawer-label">{name}</span>
                  <ChevronDown size={16} className="drawer-chev" />
                </button>
                {isOpen && (
                  <div className="drawer-sub">
                    {[url, ...rest].map((v) => (
                      <Link
                        key={v}
                        href={"/" + v}
                        className={path === "/" + v ? "active" : ""}
                        onClick={close}
                      >
                        {pages[v]}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={url}
                href={"/" + url}
                className={
                  "drawer-item-single" + (isDirectActive ? " active" : "")
                }
                onClick={close}
              >
                <span className="drawer-icon">
                  <Icon size={17} />
                </span>
                <span>{name}</span>
              </Link>
            );
          })}
        </div>

        <div className="drawer-foot">
          <Link className="btn" href="/gabung" onClick={close}>
            Gabung Kreator
            <ArrowUpRight size={17} />
          </Link>
          <Link className="btn alt" href="/kolaborasi" onClick={close}>
            Diskusikan Campaign
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </aside>

      {/* Mobile App Bottom Tab Navigation */}
      <nav className="mobile-tabbar" aria-label="Navigasi cepat mobile">
        <Link href="/" className={path === "/" ? "active" : ""}>
          <HomeIcon size={20} />
          <span>Beranda</span>
        </Link>
        <Link
          href="/bisnis"
          className={path.startsWith("/bisnis") ? "active" : ""}
        >
          <Briefcase size={20} />
          <span>Layanan</span>
        </Link>
        <Link
          href="/gabung"
          className={"tab-live" + (path.startsWith("/gabung") ? " active" : "")}
        >
          <span className="tab-live-pill">
            <Radio size={20} />
          </span>
          <span>Gabung</span>
        </Link>
        <Link href="/tim" className={path === "/tim" ? "active" : ""}>
          <UsersRound size={20} />
          <span>Tim</span>
        </Link>
        <button
          type="button"
          className={drawerOpen ? "active" : ""}
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={20} />
          <span>Menu</span>
        </button>
      </nav>
    </>
  );
}

export function Footer() {
  const path = usePathname();
  if (
    path === "/jsc" ||
    path.startsWith("/jsc/") ||
    path === "/bisnis/mcn-tap"
  )
    return null;
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo forceDark />
            <p>
              {company.name}
              <br />
              {company.location}
            </p>
            <p className="foot-meta">{company.hours}</p>
          </div>
          {[
            ["JEF Group", "tentang", "tim", "karier", "kontak"],
            ["Ekosistem", "bisnis", "agency", "karya", "cerita", "wawasan"],
            ["Terhubung", "gabung", "mitra", "kolaborasi", "bantuan"],
          ].map(([name, ...items]) => (
            <div key={name}>
              <strong>{name}</strong>
              {items.map((i) => (
                <Link key={i} href={"/" + i}>
                  {pages[i]}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="legal">
          <span>
            © 2026 {company.brand} · {company.name}
          </span>
          <Link href="/privasi">Privasi</Link>
          <Link href="/ketentuan">Ketentuan</Link>
        </div>
      </div>
    </footer>
  );
}

const icons = [Radio, ShoppingBag, Clapperboard, UsersRound];

export function Services() {
  return (
    <div className="services">
      {services.map((s, i) => {
        const Icon = icons[i];
        return (
          <Link
            href={"/bisnis/" + s.slug}
            className={"service c" + i}
            key={s.slug}
          >
            <div className="flex justify-between items-start">
              <span className="service-icon">
                <Icon size={24} />
              </span>
              <ArrowUpRight size={20} />
            </div>
            <span className="service-tag">{s.tag}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </Link>
        );
      })}
    </div>
  );
}

export function Ecosystem() {
  const [i, set] = useState(0);
  const current = services[i];
  const titles = [
    "FAMES & TEMA Agency",
    "JEF Social Commerce (JSC)",
    "Marketing & Branding Studio",
    "KOL Management",
  ];
  return (
    <div className="eco">
      <div>
        <small>
          <i />
          Ekosistem JEF Group
        </small>
        <h2>Satu jaringan terpadu untuk kreator & brand.</h2>
        <figure className="section-illus eco-illus">
          <img
            src="/images/illus-ecosystem.jpg"
            alt="Ilustrasi ekosistem TikTok LIVE, Social Commerce, dan Studio JEF Group"
            loading="lazy"
          />
          <figcaption>TikTok LIVE • Shop • Creative Studio • KOL</figcaption>
        </figure>
        {services.map((s, n) => (
          <button key={n} aria-pressed={n === i} onClick={() => set(n)}>
            <span>{s.title}</span>
            <ArrowRight size={19} />
          </button>
        ))}
      </div>
      <div className={"panel c" + i} aria-live="polite">
        <small>{current.tag}</small>
        <h3>{titles[i]}</h3>
        <p>{current.longDesc}</p>
        <ul className="check-list">
          {current.deliverables.slice(0, 3).map((item) => (
            <li key={item}>
              <CheckCircle2 size={17} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="actions">
          {i === 0 ? (
            <>
              <Action href="/agency/fames">FAMES Agency</Action>
              <Action alt href="/agency/tema">
                TEMA Agency
              </Action>
            </>
          ) : (
            <Action href={i === 1 ? "/jsc" : "/bisnis/" + current.slug}>
              Pelajari {current.title}
            </Action>
          )}
        </div>
      </div>
    </div>
  );
}

export function Workflow() {
  const [mode, setMode] = useState<"creator" | "brand">("creator");
  const active = workflows[mode];
  return (
    <div>
      <div className="row">
        <div>
          <small>
            <i />
            Alur Kerja
          </small>
          <h2 style={{ marginTop: 10 }}>{active.title}</h2>
        </div>
        <div className="options" style={{ margin: 0 }}>
          <button
            type="button"
            aria-pressed={mode === "creator"}
            onClick={() => setMode("creator")}
          >
            {workflows.creator.label}
          </button>
          <button
            type="button"
            aria-pressed={mode === "brand"}
            onClick={() => setMode("brand")}
          >
            {workflows.brand.label}
          </button>
        </div>
      </div>
      <div className="steps-grid">
        {active.steps.map((s) => (
          <div className="step-card" key={s.num}>
            <span className="step-num">{s.num}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FaqList({
  items = faqs,
}: {
  items?: { q: string; a: string }[];
}) {
  return (
    <div>
      {items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Cards({ base, limit = 0 }: { base: string; limit?: number }) {
  const [choice, set] = useState("Semua"),
    list = groups[base];

  const cats = [
    "Semua",
    ...new Set(
      base === "karya"
        ? services.map((s) => s.title)
        : list.map((e) => e.category),
    ),
  ];

  useEffect(() => {
    if (!limit) {
      const saved = new URLSearchParams(location.search).get("kategori");
      if (saved && cats.includes(saved)) set(saved);
    }
  }, [base, limit]);

  function filter(c: string) {
    const url = new URL(location.href);
    if (c === "Semua") url.searchParams.delete("kategori");
    else url.searchParams.set("kategori", c);
    history.replaceState(null, "", url);
    set(c);
  }

  const filtered = list
    .filter(
      (e) =>
        choice === "Semua" ||
        (base === "karya" ? services[e.service ?? 0].title : e.category) ===
          choice,
    )
    .slice(0, limit || undefined);

  return (
    <>
      {!limit && list.length > 0 && (
        <div className="options">
          {cats.map((c) => (
            <button
              key={c}
              aria-pressed={c === choice}
              onClick={() => filter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid3">
        {filtered.map((e) => (
          <Link
            className="article"
            key={e.slug}
            href={"/" + base + "/" + e.slug}
          >
            {e.image && <img loading="lazy" src={e.image} alt={e.title} />}
            <div className="article-meta">
              <small>{e.category}</small>
              {(e.readTime || e.date) && (
                <span>{[e.date, e.readTime].filter(Boolean).join(" · ")}</span>
              )}
            </div>
            <h3>{e.title} ↗</h3>
            <p>{e.desc}</p>
          </Link>
        ))}
      </div>
      {!filtered.length && (
        <div className="panel">
          <p>
            {list.length
              ? "Belum ada konten pada kategori ini."
              : "Konten belum tersedia."}
          </p>
          {list.length ? (
            <button className="btn" onClick={() => filter("Semua")}>
              Lihat semua
            </button>
          ) : (
            <Action href="/gabung">Kenali program</Action>
          )}
        </div>
      )}
    </>
  );
}

export function TeamPreview() {
  return (
    <div className="team-preview-grid">
      {team.map((member) => (
        <figure className="team-mini" key={member.name}>
          <img
            src={member.photo}
            alt={`Foto profil ${member.name}, ${member.role}`}
            loading="lazy"
          />
          <figcaption>
            <strong>{member.name}</strong>
            <span>
              {member.unit === "Pimpinan" ? member.role : member.unit}
            </span>
          </figcaption>
        </figure>
      ))}
      <Link className="team-mini team-mini-more" href="/tim">
        <span>7</span>
        <strong>Lihat Semua Tim</strong>
        <ArrowUpRight size={18} />
      </Link>
    </div>
  );
}

const heroTitles = [
  { top: "Kreator tumbuh.", accent: "Brand melesat." },
  { top: "Panggung LIVE.", accent: "Komunitas melekat." },
  { top: "Konten autentik.", accent: "Dampak nyata." },
];

function HeroHeadline() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIdx((prev) => (prev + 1) % heroTitles.length);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  const current = heroTitles[idx];
  return (
    <div className="hero-title-wrap">
      <h1 aria-live="polite">
        <span key={idx} className="hero-title-slide">
          <span className="hero-title-top">{current.top}</span>
          <em className="hero-grad">{current.accent}</em>
        </span>
      </h1>
      <div className="hero-dots" role="tablist" aria-label="Sorotan utama">
        {heroTitles.map((t, i) => (
          <button
            key={t.top}
            type="button"
            role="tab"
            aria-selected={i === idx}
            aria-label={`${t.top} ${t.accent}`}
            className={i === idx ? "active" : ""}
            onClick={() => setIdx(i)}
          />
        ))}
      </div>
    </div>
  );
}

const reelScenes = [
  {
    image: "/Kreator.webp",
    tag: "01 • TIKTOK LIVE STUDIO",
    title: "Pendampingan Siaran Interaktif",
    desc: "FAMES & TEMA Agency membekali kreator dengan format panggung, ritme jadwal, dan evaluasi rutin.",
  },
  {
    image: "/Event5.webp",
    tag: "02 • KOMPETISI KREATOR",
    title: "Menuju Bintang 2.0",
    desc: "Panggung kompetisi vertikal yang memperluas jangkauan komunitas kreator di seluruh Indonesia.",
  },
  {
    image: "/Event6.webp",
    tag: "03 • LIVE BATTLE ARENA",
    title: "Battle Beyond 2024",
    desc: "Duel kreatif antar-kreator untuk mempertemukan audiens baru secara suportif dan menghibur.",
  },
  {
    image: "/Event10.webp",
    tag: "04 • KOMUNITAS & STUDIO",
    title: "Fun Games & Creative Production",
    desc: "Sinergi komunitas kreator, JEF Social Commerce (JSC), dan produksi konten visual terpadu.",
  },
];

function HeroShowreel() {
  const [open, setOpen] = useState(false);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !playing || showreel.video) return;
    const id = setInterval(() => {
      setScene((prev) => (prev + 1) % reelScenes.length);
    }, 4000);
    return () => clearInterval(id);
  }, [open, playing]);

  function openReel() {
    setScene(0);
    setPlaying(true);
    setOpen(true);
  }

  const current = reelScenes[scene];

  return (
    <>
      <div className="photo">
        <div className="photo-inner">
          <img
            src="/Kreator.webp"
            fetchPriority="high"
            alt="Kreator sedang siaran TikTok LIVE di studio"
            width="1160"
            height="1450"
          />

          <span className="live">
            <span className="live-dot" aria-hidden="true" />
            LIVE
          </span>

          <div className="hero-play-wrap">
            <button
              type="button"
              className="hero-play-btn"
              onClick={openReel}
              aria-label="Putar video showreel JEF Group"
            >
              <span className="play-ring ring-1" aria-hidden="true" />
              <span className="play-ring ring-2" aria-hidden="true" />
              <span className="play-core">
                <Play size={28} fill="currentColor" />
              </span>
            </button>
            <span className="hero-play-label">Putar Showreel Studio</span>
          </div>

          <div className="photo-caption">
            <b>ON AIR</b> · FAMES & TEMA Network
          </div>
        </div>
        <div className="signal" aria-hidden="true">
          {[12, 22, 34, 18, 28, 40, 24, 34, 16, 24, 12].map((v, i) => (
            <i key={i} style={{ height: v }} />
          ))}
        </div>
      </div>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="reel-modal"
            role="dialog"
            aria-modal="true"
            aria-label="JEF Group Showreel Player"
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div className="reel-dialog">
              <div className="reel-topbar">
                <div className="reel-brand">
                  <span className="live-dot" aria-hidden="true" />
                  <strong>JEF Group Showreel</strong>
                  <span>TikTok LIVE Entertainment</span>
                </div>
                <button
                  type="button"
                  className="reel-close"
                  aria-label="Tutup pemutar video"
                  onClick={() => setOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>

              {showreel.video ? (
                <div className="reel-stage">
                  <video
                    className="reel-video"
                    controls
                    autoPlay
                    playsInline
                    poster="/Kreator.webp"
                    src={showreel.video}
                  >
                    {showreel.captions && (
                      <track
                        kind="captions"
                        src={showreel.captions}
                        srcLang="id"
                        default
                      />
                    )}
                  </video>
                </div>
              ) : (
                <div className="reel-stage">
                  <div className="reel-bars" aria-hidden="true">
                    {reelScenes.map((s, i) => (
                      <button
                        key={s.tag}
                        type="button"
                        className={
                          "reel-bar" +
                          (i < scene
                            ? " done"
                            : i === scene
                              ? playing
                                ? " active"
                                : " paused"
                              : "")
                        }
                        onClick={() => setScene(i)}
                        aria-label={`Putar adegan ${i + 1}`}
                      />
                    ))}
                  </div>

                  <img
                    src={current.image}
                    alt=""
                    aria-hidden="true"
                    className="reel-ambient"
                  />
                  <img
                    key={current.image}
                    src={current.image}
                    alt={current.title}
                    className={
                      "reel-visual" +
                      (scene === 0 ? " cover" : " contain") +
                      (playing ? " ken-burns" : " paused")
                    }
                  />
                  <div className="reel-vignette" aria-hidden="true" />

                  <div className="reel-caption">
                    <small>{current.tag}</small>
                    <h3>{current.title}</h3>
                    <p>{current.desc}</p>
                    <div className="reel-controls">
                      <div className="reel-ctrl-group">
                        <button
                          type="button"
                          className="reel-ctrl"
                          aria-label="Adegan sebelumnya"
                          onClick={() =>
                            setScene(
                              (prev) =>
                                (prev - 1 + reelScenes.length) %
                                reelScenes.length,
                            )
                          }
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          type="button"
                          className="reel-ctrl primary"
                          aria-label={playing ? "Jeda" : "Lanjutkan"}
                          onClick={() => setPlaying(!playing)}
                        >
                          {playing ? (
                            <Pause size={18} />
                          ) : (
                            <Play size={18} fill="currentColor" />
                          )}
                          <span>{playing ? "Jeda" : "Putar"}</span>
                        </button>
                        <button
                          type="button"
                          className="reel-ctrl"
                          aria-label="Adegan berikutnya"
                          onClick={() =>
                            setScene((prev) => (prev + 1) % reelScenes.length)
                          }
                        >
                          <ChevronRight size={18} />
                        </button>
                      </div>
                      <span className="reel-hint">
                        <Volume2 size={14} /> Siap MP4 showreel di{" "}
                        <code>showreel.video</code>
                      </span>
                      <Link
                        href="/gabung"
                        className="btn reel-cta"
                        onClick={() => setOpen(false)}
                      >
                        Gabung JEF <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export function Home() {
  const numbers = stats.filter((s) => s.approved && s.source && s.period),
    logos = partners.filter((p) => p.approved);
  return (
    <>
      <div className="hero-stage">
        <div className="hero-backdrop" aria-hidden="true">
          <div className="hero-multiply-img" />
          <div className="hero-scrim" />
        </div>
        <div className="wrap hero">
          <div className="copy">
            <small>
              <i />
              TIKTOK LIVE ENTERTAINMENT • JEF GROUP
            </small>
            <HeroHeadline />
            <p>
              JEF Group menghubungkan kreator dan brand melalui jaringan TikTok
              LIVE Entertainment, social commerce TikTok Shop, produksi studio
              kreatif, dan kampanye KOL terukur.
            </p>
            <div className="actions">
              <Action href="/gabung">Gabung sebagai Kreator</Action>
              <Action alt href="/bisnis/solusi">
                Diskusikan Campaign
              </Action>
            </div>
            <div className="hero-pills" aria-label="Pilar utama">
              <span>
                <Radio size={14} /> TikTok LIVE Entertainment
              </span>
              <span>
                <ShoppingBag size={14} /> TikTok Shop JSC
              </span>
              <span>
                <Sparkles size={14} /> Creative Studio & KOL
              </span>
            </div>
          </div>

          <HeroShowreel />
        </div>
      </div>

      <div className="wrap">
        <div className="highlights">
          {(numbers.length > 0
            ? numbers.map((s) => ({
                value: s.value,
                label: s.label,
                detail: s.period,
              }))
            : highlights
          ).map((item) => (
            <div className="highlight-card" key={item.label}>
              <span className="highlight-val">{item.value}</span>
              <span className="highlight-label">{item.label}</span>
              <span className="highlight-detail">{item.detail}</span>
            </div>
          ))}
        </div>

        <section className="first">
          <div className="row">
            <div>
              <small>
                <i />
                Solusi Kami
              </small>
              <h2 style={{ marginTop: 10 }}>Layanan terintegrasi</h2>
            </div>
            <Link href="/bisnis">
              Semua layanan <ArrowUpRight size={17} />
            </Link>
          </div>
          <Services />
        </section>

        <section>
          <Workflow />
        </section>

        <section>
          <Ecosystem />
        </section>

        <section>
          <div className="row">
            <div>
              <small>
                <i />
                Portofolio & Event
              </small>
              <h2 style={{ marginTop: 10 }}>Karya pilihan</h2>
            </div>
            <Link href="/karya">
              Lihat semua <ArrowUpRight size={17} />
            </Link>
          </div>
          <Cards base="karya" limit={3} />
        </section>

        {stories.length > 0 && (
          <section>
            <div className="row">
              <div>
                <small>
                  <i />
                  Sorotan Program
                </small>
                <h2 style={{ marginTop: 10 }}>Kisah & format kreator</h2>
              </div>
              <Link href="/cerita">
                Semua kisah <ArrowUpRight size={17} />
              </Link>
            </div>
            <Cards base="cerita" limit={3} />
          </section>
        )}

        {logos.length > 0 && (
          <section>
            <h2>Mitra kami</h2>
            <div className="actions">
              {logos.map((l) => (
                <img key={l.name} width="130" src={l.image} alt={l.name} />
              ))}
            </div>
          </section>
        )}

        <section className="banner">
          <div>
            <small>Di balik JEF Group</small>
            <h2>Dari studio ke layar jutaan penonton.</h2>
            <p>
              Kenali pimpinan dan para lead lintas divisi di balik{" "}
              {company.name}, tim yang mengawal perjalanan kreator LIVE,
              afiliasi JSC, hingga produksi kampanye brand setiap hari.
            </p>
            <div className="actions">
              <Action href="/tim">Lihat Profil Tim</Action>
              <Action alt href="/karier">
                Peluang Karier
              </Action>
            </div>
          </div>
          <TeamPreview />
        </section>

        <section>
          <div className="row">
            <div>
              <small>
                <i />
                Playbook & Artikel
              </small>
              <h2 style={{ marginTop: 10 }}>Wawasan terbaru</h2>
            </div>
            <Link href="/wawasan">
              Semua artikel <ArrowUpRight size={17} />
            </Link>
          </div>
          <Cards base="wawasan" limit={3} />
        </section>

        <section className="faq-layout">
          <div className="faq-visual">
            <small>
              <i />
              Pusat FAQ & Bantuan
            </small>
            <h2 style={{ marginTop: 10 }}>Pertanyaan yang sering diajukan</h2>
            <p>
              Semua informasi penting seputar pendaftaran kreator LIVE, afiliasi
              TikTok Shop, dan kampanye brand dirangkum di sini.
            </p>
            <figure className="section-illus">
              <img
                src="/images/illus-faq.jpg"
                alt="Ilustrasi pusat bantuan dan tanya jawab kreator JEF Group"
                loading="lazy"
              />
              <figcaption>
                Respon langsung dari tim Agency & BDC JEF Group
              </figcaption>
            </figure>
            <div className="actions">
              <Action alt href="/bantuan">
                Buka Pusat Bantuan
              </Action>
            </div>
          </div>
          <div className="faq-items">
            <FaqList items={faqs} />
          </div>
        </section>

        <section className="cta-panel cta-grid">
          <div>
            <small>
              <i />
              Mulai Sekarang
            </small>
            <h2 style={{ marginTop: 10 }}>
              Siap bertumbuh di ekosistem TikTok LIVE & Social Commerce?
            </h2>
            <p>
              Baik kamu kreator yang ingin naik kelas, brand yang menyiapkan
              kampanye berdampak, maupun pengelola komunitas sub-agency, tim
              JEF siap berdiskusi.
            </p>
            <div className="actions">
              <Action href="/gabung">Gabung Kreator</Action>
              <Action alt href="/kolaborasi">
                Kirim Brief Brand
              </Action>
              <Action alt href="/mitra">
                Jadi Mitra Sub-Agency
              </Action>
            </div>
          </div>
          <figure className="section-illus cta-illus">
            <img
              src="/images/illus-collab.jpg"
              alt="Ilustrasi kolaborasi kreatif studio dan kreator JEF Group"
              loading="lazy"
            />
          </figure>
        </section>
      </div>
    </>
  );
}

export function Team() {
  const [filter, set] = useState("Semua");
  const unitsList = ["Semua", ...new Set(team.map((t) => t.unit))];
  const filtered = team.filter((t) => filter === "Semua" || t.unit === filter);

  return (
    <>
      <div className="options" role="group" aria-label="Filter divisi tim">
        {unitsList.map((u) => (
          <button key={u} onClick={() => set(u)} aria-pressed={filter === u}>
            {u}
          </button>
        ))}
      </div>
      <div className="team-grid">
        {filtered.map((t) => (
          <article className="team-card" key={t.name}>
            <div className="team-photo">
              <span className="team-unit-badge">{t.unit}</span>
              <img
                src={t.photo}
                alt={`Potret ${t.name}, ${t.role} di JEF Group`}
                loading="lazy"
              />
            </div>
            <div className="team-info">
              <h3>{t.name}</h3>
              <span className="team-role">{t.role}</span>
              <p>{t.bio}</p>
              <div className="chips">
                {t.focus.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function Jobs({ slug }: { slug?: string }) {
  const [filters, set] = useState(["", "", ""]),
    [now, time] = useState(0);
  useEffect(() => {
    time(Date.now());
    const id = setInterval(() => time(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const live = jobs.filter(
    (j) =>
      j.active && Date.parse(j.end) > now && now && (!slug || j.slug === slug),
  );
  const keys = ["unit", "location", "type"] as const;
  const show = live.filter((j) =>
    keys.every((k, i) => !filters[i] || filters[i] === j[k]),
  );
  return !live.length ? (
    <div className="panel">
      <h3>
        {slug ? "Posisi ini sudah ditutup" : "Belum ada lowongan aktif saat ini"}
      </h3>
      <p>
        {slug
          ? "Periode pendaftaran posisi ini telah berakhir. Lihat kesempatan lainnya atau kenali tim kami."
          : "Saat ini belum ada posisi spesifik yang dibuka, namun kami selalu senang mengenal talenta kreatif dan operasional yang bersemangat di industri kreator."}
      </p>
      <div className="actions">
        <Action href={slug ? "/karier" : "/tim"}>
          {slug ? "Lihat posisi lain" : "Kenali Tim JEF"}
        </Action>
        <Action alt href="/kontak">
          Hubungi Human Capital
        </Action>
      </div>
    </div>
  ) : (
    <>
      {!slug && (
        <div className="actions">
          {keys.map((k, i) => (
            <select
              key={k}
              aria-label={k}
              value={filters[i]}
              onChange={(e) =>
                set(filters.map((v, n) => (n === i ? e.target.value : v)))
              }
            >
              <option value="">Semua {["divisi", "lokasi", "tipe"][i]}</option>
              {[...new Set(live.map((j) => j[k]))].map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          ))}
          <button className="btn alt" onClick={() => set(["", "", ""])}>
            Reset
          </button>
        </div>
      )}
      {!show.length && <p>Tidak ada hasil.</p>}
      {show.map((j) => (
        <div className="panel" key={j.slug}>
          <h3>{j.title}</h3>
          <p>
            {j.unit} · {j.location} · {j.type} · Tutup{" "}
            {new Date(j.end).toLocaleString("id-ID", {
              timeZone: "Asia/Jakarta",
            })}{" "}
            WIB
          </p>
          {slug && <p>{j.description}</p>}
          <Action href={slug ? j.apply : "/karier/" + j.slug}>
            {slug ? "Lamar posisi ini" : "Detail"}
          </Action>
        </div>
      ))}
    </>
  );
}

export function Share() {
  const [msg, set] = useState("Salin tautan");
  return (
    <button
      className="btn alt"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(location.href);
          set("Tautan disalin");
        } catch {
          set(location.href);
        }
      }}
    >
      {msg}
    </button>
  );
}
