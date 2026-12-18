"use client";
import { useEffect, useState, useRef } from "react";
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

function Logo() {
  return (
    <Link className="logo" aria-label="JEF Group beranda" href="/">
      <span>JEF</span> Group<i>.</i>
    </Link>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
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
    [mobile, toggle] = useState(false),
    path = usePathname(),
    ref = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement>(null);

  function close() {
    set("");
    toggle(false);
  }
  useEffect(() => {
    close();
  }, [path]);
  useEffect(() => {
    function click(e: Event) {
      if (!ref.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", click);
    return () => document.removeEventListener("pointerdown", click);
  }, []);

  return (
    <header
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          (mobile
            ? trigger.current
            : ref.current?.querySelector<HTMLButtonElement>(
                "nav button[aria-expanded=true]",
              )
          )?.focus();
          close();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap bar">
        <Logo />
        <nav aria-label="Utama" className={mobile ? "active" : ""}>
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
            className="mobile"
            aria-label={mobile ? "Tutup" : "Menu"}
            ref={trigger}
            aria-expanded={mobile}
            onClick={() => toggle(!mobile)}
          >
            {mobile ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo />
            <p>
              {company.name}
              <br />
              {company.location}
            </p>
            <p className="foot-meta">{company.hours}</p>
            <img
              src="/Juara.png"
              width="156"
              height="30"
              alt="Juara Entertainment Film"
              style={{ marginTop: 14 }}
            />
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
          <span>© 2026 {company.brand} — {company.name}</span>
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
      {team.slice(0, 6).map((member) => (
        <figure className="team-mini" key={member.name}>
          <img
            src={member.photo}
            alt={`Foto profil ${member.name}, ${member.role}`}
            loading="lazy"
          />
          <figcaption>
            <strong>{member.name}</strong>
            <span>{member.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Home() {
  const numbers = stats.filter((s) => s.approved && s.source && s.period),
    logos = partners.filter((p) => p.approved);
  return (
    <>
      <div className="hero-stage">
        <div className="wrap hero">
          <div className="copy">
            <small>
              <i />
              JEF GROUP • TIKTOK LIVE CREATOR NETWORK
            </small>
            <h1>
              Kreator tumbuh.
              <br />
              <em>Brand melesat.</em>
            </h1>
            <p>
              JEF Group menghubungkan kreator dan brand melalui jaringan TikTok
              LIVE, social commerce TikTok Shop, produksi studio kreatif, dan
              kampanye KOL terukur.
            </p>
            <div className="actions">
              <Action href="/gabung">Gabung sebagai Kreator</Action>
              <Action alt href="/bisnis/solusi">
                Diskusikan Campaign
              </Action>
            </div>
            <div className="hero-pills" aria-label="Pilar utama">
              <span>
                <Radio size={14} /> FAMES & TEMA LIVE
              </span>
              <span>
                <ShoppingBag size={14} /> TikTok Shop JSC
              </span>
              <span>
                <Sparkles size={14} /> Creative Studio & KOL
              </span>
            </div>
          </div>

          <div className="photo">
            <div className="photo-inner">
              <img
                src="/Kreator.webp"
                fetchPriority="high"
                alt="Kreator sedang siaran TikTok LIVE di studio"
                width="1160"
                height="1450"
              />
              {showreel.video && showreel.captions && (
                <video
                  className="video"
                  controls
                  preload="none"
                  playsInline
                  poster="/Kreator.webp"
                  src={showreel.video}
                >
                  <track
                    kind="captions"
                    src={showreel.captions}
                    srcLang="id"
                    default
                  />
                </video>
              )}
              <span className="live">
                <span className="live-dot" aria-hidden="true" />
                LIVE
              </span>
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
              {company.name} — tim yang mengawal perjalanan kreator LIVE,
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

        <section>
          <div className="row">
            <div>
              <small>
                <i />
                FAQ
              </small>
              <h2 style={{ marginTop: 10 }}>Pertanyaan yang sering diajukan</h2>
            </div>
            <Link href="/bantuan">
              Pusat bantuan <ArrowUpRight size={17} />
            </Link>
          </div>
          <FaqList items={faqs} />
        </section>

        <section className="cta-panel">
          <small>
            <i />
            Mulai Sekarang
          </small>
          <h2 style={{ marginTop: 10 }}>
            Siap bertumbuh di ekosistem TikTok LIVE & Social Commerce?
          </h2>
          <p>
            Baik kamu kreator yang ingin naik kelas, brand yang menyiapkan
            kampanye berdampak, maupun pengelola komunitas sub-agency — tim JEF
            siap berdiskusi.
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
                alt={`Potret ${t.name} — ${t.role} di JEF Group`}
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
