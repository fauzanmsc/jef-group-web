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
      <ArrowUpRight size={19} />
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
        <Link className="btn" href="/gabung">
          Gabung <span>Kreator</span>
          <ArrowUpRight size={18} />
        </Link>
        <button
          className="mobile"
          aria-label={mobile ? "Tutup" : "Menu"}
          ref={trigger}
          aria-expanded={mobile}
          onClick={() => toggle(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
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
              PT. Juara Entertainment Film
              <br />
              Sawangan, Depok, Jawa Barat
            </p>
            <img
              src="/Juara.png"
              width="165"
              height="32"
              alt="Juara Entertainment Film"
            />
          </div>
          {[
            ["JEF Group", "tentang", "tim", "karier", "kontak"],
            ["Ekosistem", "bisnis", "agency", "karya", "wawasan"],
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
          <span>© 2026 JEF Group</span>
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
              <Icon size={36} />
              <ArrowUpRight />
            </div>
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
  return (
    <div className="eco">
      <div>
        <small>JEF Group</small>
        <h2>Ekosistem kami</h2>
        {services.map((s, n) => (
          <button key={n} aria-pressed={n === i} onClick={() => set(n)}>
            {s.title}
            <ArrowRight />
          </button>
        ))}
      </div>
      <div className={"panel c" + i} aria-live="polite">
        <small>{services[i].tag}</small>
        <h3>
          {
            [
              "FAMES & TEMA",
              "JEF Social Commerce",
              "Marketing & Branding Studio",
              "KOL Management",
            ][i]
          }
        </h3>
        <p>{services[i].steps[0]}</p>
        <div className="actions">
          {i === 0 ? (
            <>
              <Action href="/agency/fames">FAMES</Action>
              <Action href="/agency/tema">TEMA</Action>
            </>
          ) : (
            <Action href={i === 1 ? "/jsc" : "/bisnis/" + services[i].slug}>
              Selengkapnya
            </Action>
          )}
        </div>
      </div>
    </div>
  );
}
export function Cards({ base, limit = 0 }: { base: string; limit?: number }) {
  const [choice, set] = useState("Semua"),
    list = groups[base];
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
  const cats = [
    "Semua",
    ...new Set(
      base === "karya"
        ? services.map((s) => s.title)
        : list.map((e) => e.category),
    ),
  ];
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
        {filtered.map((e, i) => (
          <Link
            className="article"
            key={e.slug}
            href={"/" + base + "/" + e.slug}
          >
            {e.image && <img loading="lazy" src={e.image} alt={e.title} />}
            <small>{e.category}</small>
            <h3>{e.title} ↗</h3>
            <p>{e.desc}</p>
          </Link>
        ))}
      </div>
      {!filtered.length && (
        <div className="panel">
          <p>
            {list.length
              ? "Belum ada karya pada kategori ini."
              : "Kisah kreator belum tersedia."}
          </p>
          {list.length ? (
            <button className="btn" onClick={() => filter("Semua")}>
              Lihat semua karya
            </button>
          ) : (
            <Action href="/gabung">Kenali program</Action>
          )}
        </div>
      )}
    </>
  );
}
export function Home() {
  const numbers = stats.filter((s) => s.approved && s.source && s.period),
    logos = partners.filter((p) => p.approved);
  return (
    <>
      <div className="wrap hero">
        <div className="copy">
          <small>
            <i />
            JEF GROUP • CREATOR NETWORK
          </small>
          <h1>
            Kreator tumbuh.
            <br />
            <em>Brand melesat.</em>
          </h1>
          <p>
            JEF Group menghubungkan kreator dan brand melalui TikTok LIVE,
            social commerce, produksi konten, dan kolaborasi KOL.
          </p>
          <div className="actions">
            <Action href="/gabung">Gabung sebagai Kreator</Action>
            <Action alt href="/bisnis/solusi">
              Diskusikan Campaign
            </Action>
          </div>
        </div>
        <div className="photo">
          <img
            src="/Kreator.webp"
            fetchPriority="high"
            alt="Ilustrasi kreator sedang siaran di studio"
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
            <Radio size={18} /> LIVE
          </span>
          <div className="signal" aria-hidden>
            {[12, 24, 36, 18, 29, 46, 26, 36, 15, 24, 12].map((v, i) => (
              <i key={i} style={{ height: v }} />
            ))}
          </div>
          <div className="stamp" aria-hidden>
            ✳︎
          </div>
        </div>
      </div>
      <div className="wrap">
        {numbers.length > 0 && (
          <div className="services">
            {numbers.map((s) => (
              <div key={s.label}>
                <h2>{s.value}</h2>
                {s.label} · {s.period}
              </div>
            ))}
          </div>
        )}
        <section className="first">
          <div className="row">
            <h2>Layanan kami</h2>
            <Link href="/bisnis">
              Semua layanan <ArrowUpRight size={18} />
            </Link>
          </div>
          <Services />
        </section>
        <section>
          <Ecosystem />
        </section>
        <section>
          <div className="row">
            <h2>Karya pilihan</h2>
            <Link href="/karya">Lihat semua ↗</Link>
          </div>
          <Cards base="karya" limit={3} />
        </section>
        {stories.length > 0 && (
          <section>
            <h2>Kisah kreator</h2>
            <Cards base="cerita" limit={3} />
          </section>
        )}
        {logos.length > 0 && (
          <section>
            <h2>Mitra kami</h2>
            {logos.map((l) => (
              <img key={l.name} width="130" src={l.image} alt={l.name} />
            ))}
          </section>
        )}
        <section className="banner">
          <small>Di balik JEF</small>
          <h2>Dari studio ke layar.</h2>
          <p>
            Kenali orang-orang di balik PT. Juara Entertainment Film dan peluang
            untuk berkarya bersama tim kami.
          </p>
          <div className="actions">
            <Action href="/tim">Kenali tim</Action>
            <Action alt href="/karier">
              Lihat karier
            </Action>
          </div>
        </section>
        <section>
          <div className="row">
            <h2>Wawasan terbaru</h2>
            <Link href="/wawasan">Semua artikel ↗</Link>
          </div>
          <Cards base="wawasan" limit={3} />
        </section>
        <section className="panel c1">
          <h2>Mari berkolaborasi.</h2>
          <div className="actions">
            <Action href="/gabung">Gabung kreator</Action>
            <Action alt href="/kolaborasi">
              Kirim brief
            </Action>
            <Action alt href="/mitra">
              Jadi mitra
            </Action>
          </div>
        </section>
      </div>
    </>
  );
}
export function Team() {
  const [filter, set] = useState("Semua");
  return (
    <>
      <div className="options">
        {["Semua", ...new Set(team.map((t) => t.unit))].map((u) => (
          <button key={u} onClick={() => set(u)} aria-pressed={filter === u}>
            {u}
          </button>
        ))}
      </div>
      <div className="grid3">
        {team
          .filter((t) => filter === "Semua" || t.unit === filter)
          .map((t) => (
            <details key={t.name}>
              <summary>
                <small>
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </small>
                <h3>{t.name}</h3>
                {t.role}
              </summary>
              <p>{t.bio}</p>
            </details>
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
      <p>
        {slug
          ? "Posisi ini sudah ditutup."
          : "Saat ini belum ada posisi yang dibuka. Kenali tim JEF sambil menunggu kesempatan berikutnya."}
      </p>
      <Action href={slug ? "/karier" : "/tim"}>
        {slug ? "Posisi lain" : "Lihat tim"}
      </Action>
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
          <button onClick={() => set(["", "", ""])}>Reset</button>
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
