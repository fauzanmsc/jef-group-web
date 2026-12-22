"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Compass,
  Crown,
  Globe,
  Heart,
  HelpCircle,
  Home as HomeIcon,
  Layers,
  Mail,
  MapPin,
  Menu,
  Moon,
  Quote,
  Radio,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Sun,
  TrendingUp,
  UsersRound,
  Utensils,
  Video,
  X,
} from "lucide-react";
import { agency, business, company, map } from "./data";
import { Form } from "./forms";
import {
  jscAdvantages,
  jscCategories,
  jscCreators,
  jscFaqs,
  jscPartners,
  jscServices,
  jscSteps,
  jscTestimonials,
  jscTitles,
  jscTracks,
} from "./jsc-data";

const serviceIcons = [UsersRound, Store, Radio, Video];
const categoryIcons = [
  Sparkles,
  Shirt,
  Utensils,
  HomeIcon,
  Smartphone,
  Heart,
];

const marqueeItems = [
  "JEF SOCIAL COMMERCE",
  "TIKTOK SHOP MCN & TAP",
  "CREATOR NETWORK HUB",
  "LIVE SELLING STUDIO",
  "AFFILIATE GMV GROWTH",
  "BRAND PARTNERSHIP",
];

const navLinks = [
  { href: "/jsc", label: "Beranda", icon: HomeIcon },
  { href: "/jsc/kreator", label: "Kreator", icon: UsersRound },
  { href: "/jsc/ekosistem", label: "Ekosistem", icon: Compass },
  { href: "/jsc/solusi", label: "Solusi", icon: Layers },
  { href: "/jsc/alur", label: "Alur", icon: TrendingUp },
  { href: "/jsc/faq", label: "FAQ", icon: HelpCircle },
];

const appShortcuts = [
  { href: "/jsc/kreator", label: "Kreator", sub: "Katalog GMV", icon: UsersRound },
  { href: "/jsc/solusi", label: "Solusi", sub: "MCN & TAP", icon: Layers },
  { href: "/jsc/ekosistem", label: "Ekosistem", sub: "TikTok Shop", icon: Compass },
  { href: "/jsc/alur", label: "Alur Kerja", sub: "Studio & Sampel", icon: TrendingUp },
  { href: "/jsc/seller", label: "Brief Seller", sub: "Brand Partner", icon: Store },
  { href: "/jsc/faq", label: "FAQ", sub: "Bantuan JSC", icon: HelpCircle },
];

function useJscTheme() {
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
      // Ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", next === "dark" ? "#080706" : "#fbf8f1");
    }
  }

  return { theme, toggleTheme };
}

function useJscFavicon() {
  useEffect(() => {
    const jscIcon = "/images/logo/logomark-jsc.png";
    const defaultIcon = "/icon.png";
    const setIcons = (href: string) => {
      const links = document.querySelectorAll<HTMLLinkElement>(
        'link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]',
      );
      if (links.length) {
        links.forEach((l) => {
          l.href = href;
        });
      } else {
        const link = document.createElement("link");
        link.rel = "icon";
        link.href = href;
        document.head.appendChild(link);
      }
    };
    setIcons(jscIcon);
    return () => {
      setIcons(defaultIcon);
    };
  }, []);
}

function JscBrand({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <Link
      href="/jsc"
      className={"jsc-brand jsc-brand-" + size}
      aria-label="JEF Social Commerce beranda"
    >
      <img
        src="/images/logo/logo-jsc-border.png"
        alt="JEF Social Commerce MCN Business"
        className="jsc-logo-img"
      />
    </Link>
  );
}

function JscHeadline() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIdx((prev) => (prev + 1) % jscTitles.length);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  const current = jscTitles[idx];
  return (
    <div className="jsc-title-wrap">
      <h1 aria-live="polite">
        <span key={idx} className="hero-title-slide">
          <span className="hero-title-top">{current.top}</span>
          <em className="jsc-gold-grad">{current.accent}</em>
        </span>
      </h1>
      <div className="jsc-dots" role="tablist" aria-label="Sorotan JSC">
        {jscTitles.map((t, i) => (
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

function SubPageHeader({
  kicker,
  title,
  desc,
}: {
  kicker: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="jsc-sub-head">
      <div className="jsc-hero-backdrop" aria-hidden="true">
        <div className="jsc-gold-orb orb-1" />
      </div>
      <div className="wrap jsc-sub-head-inner">
        <Link href="/jsc" className="jsc-back-pill">
          <ArrowLeft size={15} />
          Beranda JSC
        </Link>
        <span className="jsc-kicker">
          <Crown size={14} /> {kicker}
        </span>
        <h1>{title}</h1>
        <p className="jsc-lead">{desc}</p>
      </div>
    </div>
  );
}

function CreatorCatalogBlock({ showFilter = true }: { showFilter?: boolean }) {
  const [cat, setCat] = useState("Semua");
  const categories = ["Semua", ...new Set(jscCreators.map((c) => c.category))];
  const visible = jscCreators.filter(
    (c) => cat === "Semua" || c.category === cat,
  );

  return (
    <>
      {showFilter && (
        <div className="jsc-filter-bar" role="group" aria-label="Filter kategori kreator">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={cat === item}
              className={cat === item ? "active" : ""}
              onClick={() => setCat(item)}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      <div className="jsc-creator-grid">
        {visible.map((cr) => (
          <article className="jsc-glass jsc-creator-card" key={cr.handle}>
            <div className="jsc-creator-media">
              <img
                src={cr.photo}
                alt={`Foto kreator JSC ${cr.name} (${cr.handle})`}
                loading="lazy"
              />
              <span className="jsc-creator-cat">{cr.category}</span>
              <div className="jsc-gmv-badge">
                <TrendingUp size={13} />
                <div>
                  <strong>{cr.gmv}</strong>
                  <span>{cr.gmvPeriod}</span>
                </div>
              </div>
            </div>

            <div className="jsc-creator-body">
              <div className="jsc-creator-name">
                <h3>{cr.name}</h3>
                <BadgeCheck size={17} className="jsc-verified" aria-label="Kreator JSC terverifikasi" />
              </div>
              <span className="jsc-creator-handle">{cr.handle}</span>
              <p className="jsc-creator-desc">{cr.highlight}</p>

              <div className="jsc-creator-metrics">
                <div>
                  <strong>{cr.followers}</strong>
                  <span>Followers</span>
                </div>
                <div>
                  <strong>{cr.avgViews}</strong>
                  <span>Avg Views</span>
                </div>
                <div>
                  <strong>{cr.format}</strong>
                  <span>Fokus</span>
                </div>
              </div>

              <Link href="/jsc/seller" className="jsc-creator-cta">
                Ajukan Kolaborasi
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function BrandPartnersBlock() {
  return (
    <div className="jsc-partners-shell jsc-glass">
      <div className="jsc-partners-head">
        <div>
          <span className="jsc-kicker">
            <Store size={14} /> BRAND PARTNERSHIP
          </span>
          <h3>Dipercaya berbagai brand & seller lintas kategori TikTok Shop</h3>
        </div>
        <Link href="/jsc/seller" className="jsc-text-link">
          Jadi Brand Partner <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="jsc-partners-grid">
        {jscPartners.map((brand) => (
          <div className="jsc-partner-tile" key={brand.name}>
            {brand.logo ? (
              <img
                src={brand.logo}
                alt={`Logo brand partner ${brand.name}`}
                className="jsc-partner-img"
                loading="lazy"
              />
            ) : (
              <span className="jsc-partner-mark" aria-hidden="true">
                {brand.mark}
              </span>
            )}
            <div className="jsc-partner-info">
              <strong>{brand.name}</strong>
              <span>{brand.sector}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialsBlock() {
  return (
    <div className="jsc-testi-grid">
      {jscTestimonials.map((t) => (
        <article className="jsc-glass jsc-testi-card" key={t.name + t.role}>
          <div className="jsc-testi-top">
            <span className="jsc-gold-tag">{t.badge}</span>
            <div className="jsc-stars" aria-label="Rating 5 dari 5">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} size={13} fill="currentColor" />
              ))}
            </div>
          </div>
          <Quote size={20} className="jsc-quote-ico" aria-hidden="true" />
          <p className="jsc-testi-quote">&ldquo;{t.quote}&rdquo;</p>
          <div className="jsc-testi-impact">
            <TrendingUp size={13} />
            <span>{t.impact}</span>
          </div>
          <div className="jsc-testi-author">
            <img
              src={t.photo}
              alt={`Foto profil ${t.name}`}
              className="jsc-author-photo"
              loading="lazy"
            />
            <div>
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function DualEcosystemBlock() {
  const [track, setTrack] = useState<"creator" | "seller">("creator");
  const activeTrack = jscTracks[track];
  const primaryHref = track === "creator" ? "/jsc/daftar" : "/jsc/seller";
  const secondaryHref = track === "creator" ? "/jsc/kreator" : "/jsc/solusi";
  const secondaryLabel =
    track === "creator" ? "Lihat Katalog Kreator" : "Lihat Solusi MCN & TAP";

  return (
    <>
      <div className="jsc-head-row">
        <div>
          <span className="jsc-kicker">
            <Sparkles size={14} /> SOCIAL COMMERCE PLATFORM
          </span>
          <h2>Dirancang untuk kreator & seller TikTok Shop.</h2>
        </div>
        <div className="jsc-switch" role="tablist" aria-label="Pilih peran">
          <button
            type="button"
            role="tab"
            aria-selected={track === "creator"}
            className={track === "creator" ? "active" : ""}
            onClick={() => setTrack("creator")}
          >
            <UsersRound size={16} />
            Kreator Afiliasi
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={track === "seller"}
            className={track === "seller" ? "active" : ""}
            onClick={() => setTrack("seller")}
          >
            <Store size={16} />
            Brand & Seller
          </button>
        </div>
      </div>

      <div className="jsc-platform-grid">
        <figure className="jsc-platform-visual">
          <img
            src="/images/jsc-tiktok-shop.jpg"
            alt="Ilustrasi platform TikTok Shop dan Social Commerce dengan keranjang belanja emas"
            loading="lazy"
          />
          <figcaption>
            <span>TIKTOK SHOP · SOCIAL COMMERCE</span>
            <strong>
              Dari video pendek & sesi LIVE langsung menuju checkout
            </strong>
          </figcaption>
        </figure>

        <div className="jsc-glass jsc-track-card" aria-live="polite">
          <span className="jsc-gold-tag">{activeTrack.badge}</span>
          <h3>{activeTrack.title}</h3>
          <p>{activeTrack.desc}</p>
          <ul className="jsc-checklist">
            {activeTrack.benefits.map((b) => (
              <li key={b}>
                <CheckCircle2 size={18} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="jsc-actions">
            <Link href={primaryHref} className="jsc-btn">
              {activeTrack.ctaPrimary.label}
              <ArrowUpRight size={17} />
            </Link>
            <Link href={secondaryHref} className="jsc-btn ghost">
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export function JscSubsite({ subpage = "" }: { subpage?: string }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const path = usePathname();
  const { theme, toggleTheme } = useJscTheme();

  useJscFavicon();

  useEffect(() => {
    setDrawerOpen(false);
  }, [path]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const currentRoute = path === "/bisnis/mcn-tap" ? "/jsc" : path || "/jsc";

  return (
    <div className="jsc-app">
      {/* Standalone Flagship JSC Navbar */}
      <header className="jsc-header">
        <div className="wrap jsc-bar">
          <JscBrand />
          <nav
            className="jsc-nav-pill"
            aria-label="Navigasi JEF Social Commerce"
          >
            {navLinks.map((item) => {
              const active = currentRoute === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "active" : ""}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="jsc-header-right">
            <button
              type="button"
              className="jsc-theme-btn"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Aktifkan mode terang"
                  : "Aktifkan mode gelap"
              }
              title={theme === "dark" ? "Mode Terang" : "Mode Gelap"}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link href="/jsc/seller" className="jsc-btn ghost jsc-nav-seller">
              Brief Seller
            </Link>
            <Link href="/jsc/daftar" className="jsc-btn jsc-nav-cta">
              Gabung Afiliasi
              <ArrowUpRight size={16} />
            </Link>
            <button
              type="button"
              className="jsc-mobile-trigger"
              aria-label={drawerOpen ? "Tutup menu JSC" : "Buka menu JSC"}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(!drawerOpen)}
            >
              {drawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile-App Slide-Over Sidebar Drawer */}
      <div
        className={"drawer-backdrop" + (drawerOpen ? " open" : "")}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />
      <aside
        className={"mobile-drawer jsc-drawer" + (drawerOpen ? " open" : "")}
        aria-label="Menu mobile JEF Social Commerce"
        aria-hidden={!drawerOpen}
      >
        <div className="drawer-head">
          <JscBrand size="sm" />
          <button
            type="button"
            className="drawer-close"
            aria-label="Tutup sidebar JSC"
            onClick={() => setDrawerOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-app-bar">
          <div className="drawer-live-chip">
            <span className="jsc-dot-gold" aria-hidden="true" />
            MCN & TAP Business
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={theme === "light"}
            aria-label={
              theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
            }
            className={
              "theme-switch jsc-theme-switch" +
              (theme === "light" ? " is-light" : "")
            }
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
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = currentRoute === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={"drawer-item-single" + (active ? " active" : "")}
                onClick={() => setDrawerOpen(false)}
              >
                <span className="drawer-icon jsc-drawer-icon">
                  <Icon size={17} />
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="jsc-drawer-divider" />

          <Link
            href="/jsc/daftar"
            className={
              "drawer-item-single" +
              (currentRoute === "/jsc/daftar" ? " active" : "")
            }
            onClick={() => setDrawerOpen(false)}
          >
            <span className="drawer-icon jsc-drawer-icon">
              <Sparkles size={17} />
            </span>
            <span>Daftar Kreator Afiliasi</span>
          </Link>
          <Link
            href="/jsc/seller"
            className={
              "drawer-item-single" +
              (currentRoute === "/jsc/seller" ? " active" : "")
            }
            onClick={() => setDrawerOpen(false)}
          >
            <span className="drawer-icon jsc-drawer-icon">
              <Store size={17} />
            </span>
            <span>Brief Brand & Seller</span>
          </Link>
        </div>

        <div className="drawer-foot">
          <Link
            className="jsc-btn"
            href="/jsc/daftar"
            onClick={() => setDrawerOpen(false)}
          >
            Daftar Kreator Afiliasi
            <ArrowUpRight size={17} />
          </Link>
          <Link
            className="jsc-btn ghost"
            href="/jsc/seller"
            onClick={() => setDrawerOpen(false)}
          >
            Kirim Brief Seller / Brand
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </aside>

      {/* Native Mobile-App Bottom Tab Bar */}
      <nav className="mobile-tabbar jsc-tabbar" aria-label="Navigasi cepat JSC">
        <Link href="/jsc" className={currentRoute === "/jsc" ? "active" : ""}>
          <HomeIcon size={19} />
          <span>Beranda</span>
        </Link>
        <Link
          href="/jsc/kreator"
          className={currentRoute === "/jsc/kreator" ? "active" : ""}
        >
          <UsersRound size={19} />
          <span>Kreator</span>
        </Link>
        <Link
          href="/jsc/daftar"
          className={
            "tab-live" + (currentRoute === "/jsc/daftar" ? " active" : "")
          }
        >
          <span className="tab-live-pill jsc-gold-tab-pill">
            <Sparkles size={19} />
          </span>
          <span>Daftar</span>
        </Link>
        <Link
          href="/jsc/solusi"
          className={currentRoute === "/jsc/solusi" ? "active" : ""}
        >
          <Layers size={19} />
          <span>Solusi</span>
        </Link>
        <button
          type="button"
          className={drawerOpen ? "active" : ""}
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={19} />
          <span>Menu</span>
        </button>
      </nav>

      {/* ================= PAGE CONTENT ROUTER ================= */}
      {subpage === "" && (
        <>
          {/* Hero Stage: Creator TikTok Shop Agency Network Hub Wide World */}
          <section className="jsc-hero-stage">
            <div className="jsc-hero-backdrop" aria-hidden="true">
              <div className="jsc-gold-orb orb-1" />
              <div className="jsc-gold-orb orb-2" />
            </div>

            <div className="wrap jsc-hero">
              <div className="jsc-hero-copy">
                <div className="jsc-gold-pill">
                  <Globe size={13} />
                  CREATOR TIKTOK SHOP NETWORK HUB
                </div>
                <JscHeadline />
                <p className="jsc-lead">
                  JEF Social Commerce (JSC) adalah hub agency MCN & TAP TikTok
                  Shop yang menghubungkan jaringan kreator afiliasi dan brand
                  lintas kategori lewat video keranjang kuning dan live selling
                  terukur.
                </p>
                <div className="jsc-actions">
                  <Link href="/jsc/daftar" className="jsc-btn lg">
                    Gabung Kreator Afiliasi
                    <ArrowUpRight size={18} />
                  </Link>
                  <Link href="/jsc/seller" className="jsc-btn ghost lg">
                    Konsultasi Brand & Seller
                    <ArrowUpRight size={18} />
                  </Link>
                </div>

                <div className="jsc-mini-pillars" aria-label="Pilar JSC">
                  <div className="jsc-glass jsc-mini-pill-card">
                    <strong>MCN Hub</strong>
                    <span>Jaringan Kreator</span>
                  </div>
                  <div className="jsc-glass jsc-mini-pill-card">
                    <strong>TAP Partner</strong>
                    <span>Katalog & Sampel</span>
                  </div>
                  <div className="jsc-glass jsc-mini-pill-card">
                    <strong>Live & Video</strong>
                    <span>Konversi Shop</span>
                  </div>
                </div>
              </div>

              <div className="jsc-hero-visual">
                <div className="jsc-hub-banner">
                  <img
                    src="/images/jsc-hero-community.jpg"
                    fetchPriority="high"
                    alt="Komunitas kreator TikTok Shop JEF Social Commerce memegang handphone saat sesi live shop"
                  />
                  <div className="jsc-float-chip top">
                    <UsersRound size={14} />
                    JSC Creator Community
                  </div>
                  <div className="jsc-float-chip bottom">
                    <TrendingUp size={15} />
                    Live Shop & Affiliate Hub
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Mobile App Quick-Launcher Horizontal Strip */}
          <div className="jsc-app-shortcuts-wrap">
            <div
              className="jsc-app-shortcuts"
              aria-label="Pintasan halaman JSC"
            >
              {appShortcuts.map((sc) => {
                const Icon = sc.icon;
                return (
                  <Link
                    href={sc.href}
                    key={sc.href}
                    className="jsc-glass jsc-shortcut-card"
                  >
                    <span className="jsc-shortcut-ico">
                      <Icon size={18} />
                    </span>
                    <strong>{sc.label}</strong>
                    <span>{sc.sub}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Champagne-Gold Marquee */}
          <div className="jsc-marquee" aria-hidden="true">
            <div className="jsc-marquee-track">
              {[...marqueeItems, ...marqueeItems, ...marqueeItems].map(
                (text, idx) => (
                  <span key={idx}>
                    <b>✦</b> {text}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="wrap">
            {/* Brand Partnership Strip */}
            <section className="jsc-section jsc-section-tight">
              <BrandPartnersBlock />
            </section>

            {/* Creator Catalog with GMV */}
            <section className="jsc-section">
              <div className="jsc-head-row">
                <div>
                  <span className="jsc-kicker">
                    <UsersRound size={14} /> KATALOG KREATOR JSC
                  </span>
                  <h2>Kreator afiliasi pilihan dengan performa GMV terukur.</h2>
                </div>
                <Link href="/jsc/kreator" className="jsc-text-link">
                  Lihat semua katalog kreator <ArrowUpRight size={16} />
                </Link>
              </div>
              <CreatorCatalogBlock showFilter={true} />
            </section>

            {/* Social Commerce Platform */}
            <section className="jsc-section">
              <DualEcosystemBlock />
            </section>

            {/* Solusi MCN & TAP + 6 Verticals */}
            <section className="jsc-section">
              <div className="jsc-head-row">
                <div>
                  <span className="jsc-kicker">
                    <Crown size={14} /> SOLUSI MCN & TAP
                  </span>
                  <h2>Empat layanan inti pendorong konversi.</h2>
                </div>
                <Link href="/jsc/solusi" className="jsc-text-link">
                  Buka halaman Solusi lengkap <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="jsc-srv-grid">
                {jscServices.map((srv, idx) => {
                  const Icon = serviceIcons[idx];
                  return (
                    <article className="jsc-glass jsc-srv-card" key={srv.title}>
                      <div className="jsc-srv-head">
                        <span className="jsc-srv-icon">
                          <Icon size={22} />
                        </span>
                        <span className="jsc-gold-tag">{srv.tag}</span>
                      </div>
                      <h3>{srv.title}</h3>
                      <p>{srv.desc}</p>
                      <ul className="jsc-checklist compact">
                        {srv.points.map((pt) => (
                          <li key={pt}>
                            <CheckCircle2 size={15} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>

              <div className="jsc-cat-shell jsc-glass">
                <div className="jsc-cat-shell-head">
                  <div>
                    <span className="jsc-kicker">
                      <ShoppingBag size={14} /> VERTIKAL PRODUK TIKTOK SHOP
                    </span>
                    <h3>Enam kategori produk unggulan di jaringan JSC</h3>
                  </div>
                  <Link href="/jsc/seller" className="jsc-text-link">
                    Ajukan katalog produk Anda <ArrowUpRight size={16} />
                  </Link>
                </div>

                <div className="jsc-cat-grid">
                  {jscCategories.map((cat, idx) => {
                    const Icon = categoryIcons[idx];
                    return (
                      <div className="jsc-glass jsc-cat-item" key={cat.name}>
                        <div className="jsc-cat-top">
                          <span className="jsc-cat-icon">
                            <Icon size={18} />
                          </span>
                          <span className="jsc-cat-tag">{cat.tag}</span>
                        </div>
                        <h4>{cat.name}</h4>
                        <p>{cat.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Testimoni Kreator & Brand Partner */}
            <section className="jsc-section">
              <div className="jsc-head-row">
                <div>
                  <span className="jsc-kicker">
                    <Star size={14} /> TESTIMONI
                  </span>
                  <h2>Kata kreator & brand partner tentang JSC.</h2>
                </div>
              </div>
              <TestimonialsBlock />
            </section>

            {/* Alur Kerja & Studio Live Selling */}
            <section className="jsc-section">
              <div className="jsc-flow-split">
                <div>
                  <span className="jsc-kicker">
                    <TrendingUp size={14} /> ALUR KOLABORASI
                  </span>
                  <h2 style={{ marginTop: 10 }}>
                    Empat langkah ringkas menuju performa optimal.
                  </h2>
                  <p>
                    Proses transparan sejak awal, dari kurasi produk hingga
                    evaluasi konversi rutin bersama tim JSC.
                  </p>

                  <div className="jsc-steps-vertical">
                    {jscSteps.map((step) => (
                      <div className="jsc-step-row" key={step.num}>
                        <span className="jsc-step-badge">{step.num}</span>
                        <div>
                          <h3>{step.title}</h3>
                          <p>{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="jsc-actions">
                    <Link href="/jsc/alur" className="jsc-btn ghost">
                      Detail Alur & Persiapan
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>

                <div className="jsc-studio-side">
                  <figure className="jsc-studio-visual">
                    <img
                      src="/images/jsc-studio-gold.jpg"
                      alt="Ilustrasi kotak sampel produk dan studio live selling emas JEF Social Commerce"
                      loading="lazy"
                    />
                    <figcaption>
                      <span>LIVE SELLING & SAMPLE HUB</span>
                      <strong>
                        Koordinasi sampel transparan & dukungan studio
                        profesional
                      </strong>
                    </figcaption>
                  </figure>

                  <div className="jsc-trust-row">
                    <div className="jsc-glass jsc-trust-mini">
                      <ShieldCheck size={20} className="jsc-gold-ico" />
                      <div>
                        <strong>Transparan di Awal</strong>
                        <span>Detail sampel & komisi jelas sebelum brief</span>
                      </div>
                    </div>
                    <div className="jsc-glass jsc-trust-mini">
                      <Sparkles size={20} className="jsc-gold-ico" />
                      <div>
                        <strong>Berbasis Kecocokan</strong>
                        <span>Produk selaras dengan audiens kreator</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ Preview & CTA */}
            <section className="jsc-section jsc-faq-split">
              <div className="jsc-faq-side">
                <span className="jsc-kicker">
                  <Crown size={14} /> TANYA JAWAB & KONTAK
                </span>
                <h2>Pertanyaan seputar MCN & TAP JSC.</h2>
                <p>
                  Siap mulai sebagai kreator afiliasi atau ingin mendiskusikan
                  strategi produk toko Anda di TikTok Shop?
                </p>

                <div className="jsc-glass jsc-action-box">
                  <span className="jsc-gold-tag">MULAI SEKARANG</span>
                  <h3>Bangun pertumbuhan TikTok Shop bersama JSC.</h3>
                  <div className="jsc-actions">
                    <Link href="/jsc/daftar" className="jsc-btn">
                      Daftar Afiliasi
                      <ArrowUpRight size={16} />
                    </Link>
                    <Link href="/jsc/seller" className="jsc-btn ghost">
                      Brief Seller
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                  <div className="jsc-concierge-links">
                    <a href={"mailto:" + agency}>
                      <Mail size={15} /> {agency}
                    </a>
                    <a href={"mailto:" + business}>
                      <Mail size={15} /> {business}
                    </a>
                  </div>
                </div>
              </div>

              <div className="jsc-faq-list">
                {jscFaqs.slice(0, 4).map((item) => (
                  <details key={item.q} className="jsc-faq-item">
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
                <div className="jsc-actions">
                  <Link href="/jsc/faq" className="jsc-btn ghost">
                    Lihat semua FAQ & Kontak JSC
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </>
      )}

      {subpage === "kreator" && (
        <>
          <SubPageHeader
            kicker="KATALOG KREATOR JSC"
            title="Profil & Performa GMV Kreator Afiliasi."
            desc="Temukan profil kreator TikTok Shop di jaringan JSC berdasarkan kategori produk, format siaran, dan capaian GMV untuk kampanye brand Anda."
          />
          <div className="wrap">
            <section className="jsc-section jsc-section-tight">
              <CreatorCatalogBlock showFilter={true} />
            </section>

            <section className="jsc-section">
              <BrandPartnersBlock />
            </section>

            <section className="jsc-section">
              <div className="jsc-head-row">
                <div>
                  <span className="jsc-kicker">
                    <Star size={14} /> TESTIMONI
                  </span>
                  <h2>Pengalaman kolaborasi bersama jaringan JSC.</h2>
                </div>
              </div>
              <TestimonialsBlock />
            </section>
          </div>
        </>
      )}

      {subpage === "ekosistem" && (
        <>
          <SubPageHeader
            kicker="EKOSISTEM TIKTOK SHOP"
            title="Ekosistem Social Commerce JSC."
            desc="Menghubungkan kreator afiliasi dan pemilik brand TikTok Shop dalam satu platform kolaborasi yang transparan, terkurasi, dan berorientasi konversi."
          />
          <div className="wrap">
            <section className="jsc-section jsc-section-tight">
              <DualEcosystemBlock />
            </section>

            <section className="jsc-section">
              <div className="jsc-head-row">
                <div>
                  <span className="jsc-kicker">
                    <ShieldCheck size={14} /> KEUNGGULAN AGENCY
                  </span>
                  <h2>Kenapa brand & kreator memilih JSC?</h2>
                </div>
              </div>
              <div className="jsc-srv-grid">
                {jscAdvantages.map((adv) => (
                  <div className="jsc-glass" key={adv.title}>
                    <ShieldCheck size={22} className="jsc-gold-ico" />
                    <h3 style={{ marginTop: 12 }}>{adv.title}</h3>
                    <p style={{ marginBottom: 0 }}>{adv.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="jsc-section">
              <TestimonialsBlock />
            </section>
          </div>
        </>
      )}

      {subpage === "solusi" && (
        <>
          <SubPageHeader
            kicker="SOLUSI MCN & TAP"
            title="Layanan & Vertikal Produk TikTok Shop."
            desc="Dari pengelolaan kreator afiliasi, pencocokan produk seller (TAP), sesi live selling, hingga produksi video keranjang kuning."
          />
          <div className="wrap">
            <section className="jsc-section jsc-section-tight">
              <div className="jsc-srv-grid">
                {jscServices.map((srv, idx) => {
                  const Icon = serviceIcons[idx];
                  return (
                    <article className="jsc-glass jsc-srv-card" key={srv.title}>
                      <div className="jsc-srv-head">
                        <span className="jsc-srv-icon">
                          <Icon size={22} />
                        </span>
                        <span className="jsc-gold-tag">{srv.tag}</span>
                      </div>
                      <h3>{srv.title}</h3>
                      <p>{srv.desc}</p>
                      <ul className="jsc-checklist compact">
                        {srv.points.map((pt) => (
                          <li key={pt}>
                            <CheckCircle2 size={15} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>

              <div className="jsc-cat-shell jsc-glass">
                <div className="jsc-cat-shell-head">
                  <div>
                    <span className="jsc-kicker">
                      <ShoppingBag size={14} /> ENAM VERTIKAL UTAMA
                    </span>
                    <h3>Kategori produk di jaringan kreator JSC</h3>
                  </div>
                  <Link href="/jsc/seller" className="jsc-btn">
                    Kirim Brief Seller <ArrowUpRight size={16} />
                  </Link>
                </div>
                <div className="jsc-cat-grid">
                  {jscCategories.map((cat, idx) => {
                    const Icon = categoryIcons[idx];
                    return (
                      <div className="jsc-glass jsc-cat-item" key={cat.name}>
                        <div className="jsc-cat-top">
                          <span className="jsc-cat-icon">
                            <Icon size={18} />
                          </span>
                          <span className="jsc-cat-tag">{cat.tag}</span>
                        </div>
                        <h4>{cat.name}</h4>
                        <p>{cat.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="jsc-section">
              <BrandPartnersBlock />
            </section>
          </div>
        </>
      )}

      {subpage === "alur" && (
        <>
          <SubPageHeader
            kicker="ALUR KERJA & STUDIO"
            title="Cara Kolaborasi Berjalan di JSC."
            desc="Tahapan terstruktur mulai dari kurasi produk dan pengiriman sampel, produksi konten keranjang kuning, sesi live selling, sampai evaluasi hasil."
          />
          <div className="wrap">
            <section className="jsc-section jsc-section-tight">
              <div className="jsc-flow-split">
                <div>
                  <div className="jsc-steps-vertical" style={{ marginTop: 0 }}>
                    {jscSteps.map((step) => (
                      <div className="jsc-step-row" key={step.num}>
                        <span className="jsc-step-badge">{step.num}</span>
                        <div>
                          <h3>{step.title}</h3>
                          <p>{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="jsc-studio-side">
                  <figure className="jsc-studio-visual">
                    <img
                      src="/images/jsc-studio-gold.jpg"
                      alt="Studio live selling dan kotak sampel produk JEF Social Commerce"
                    />
                    <figcaption>
                      <span>LIVE SELLING & SAMPLE HUB</span>
                      <strong>
                        Dukungan alur sampel, brief jelas, dan evaluasi berkala
                      </strong>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </section>

            <section className="jsc-section">
              <div className="jsc-srv-grid">
                <div className="jsc-glass">
                  <span className="jsc-gold-tag">PERSIAPAN KREATOR</span>
                  <h3>Yang perlu disiapkan sebelum mendaftar</h3>
                  <ul className="jsc-checklist">
                    <li>
                      <CheckCircle2 size={17} />
                      <span>
                        Akun TikTok aktif dan kategori minat konten utama
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={17} />
                      <span>
                        Contoh video review produk (opsional bila sudah ada)
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={17} />
                      <span>
                        Komitmen pada jadwal publikasi dan ulasan yang jujur
                      </span>
                    </li>
                  </ul>
                  <div className="jsc-actions">
                    <Link href="/jsc/daftar" className="jsc-btn">
                      Daftar Kreator Afiliasi <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>

                <div className="jsc-glass">
                  <span className="jsc-gold-tag">PERSIAPAN SELLER / BRAND</span>
                  <h3>Yang perlu disiapkan pada brief toko</h3>
                  <ul className="jsc-checklist">
                    <li>
                      <CheckCircle2 size={17} />
                      <span>
                        Tautan toko TikTok Shop dan daftar produk prioritas
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={17} />
                      <span>
                        Kesiapan stok, ketentuan sampel, dan target periode
                        tayang
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={17} />
                      <span>
                        Pesan utama produk serta klaim resmi yang wajib dijaga
                      </span>
                    </li>
                  </ul>
                  <div className="jsc-actions">
                    <Link href="/jsc/seller" className="jsc-btn">
                      Kirim Brief Seller <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </>
      )}

      {subpage === "faq" && (
        <>
          <SubPageHeader
            kicker="FAQ & KONTAK JSC"
            title="Pertanyaan Umum & Saluran Resmi."
            desc="Temukan jawaban lengkap mengenai pendaftaran afiliasi JSC, mekanisme sampel, komisi TikTok Shop, serta kontak tim kami."
          />
          <div className="wrap">
            <section className="jsc-section jsc-section-tight jsc-faq-split">
              <div className="jsc-faq-side">
                <div
                  className="jsc-glass jsc-action-box"
                  style={{ marginTop: 0 }}
                >
                  <span className="jsc-gold-tag">JSC CONCIERGE DESK</span>
                  <h3>Hubungi Tim JSC Langsung</h3>
                  <p>
                    Pilih jalur sesuai kebutuhan Anda agar pesan langsung
                    diterima oleh PIC yang tepat.
                  </p>
                  <div className="jsc-concierge-links">
                    <a href={"mailto:" + agency}>
                      <Mail size={15} /> Kreator: {agency}
                    </a>
                    <a href={"mailto:" + business}>
                      <Mail size={15} /> Seller & Brand: {business}
                    </a>
                    <a href={map} target="_blank" rel="noopener noreferrer">
                      <MapPin size={15} /> {company.location}
                    </a>
                  </div>
                  <div className="jsc-actions">
                    <Link href="/jsc/daftar" className="jsc-btn">
                      Daftar Afiliasi <ArrowUpRight size={16} />
                    </Link>
                    <Link href="/jsc/seller" className="jsc-btn ghost">
                      Brief Seller
                    </Link>
                  </div>
                </div>
              </div>

              <div className="jsc-faq-list">
                {jscFaqs.map((item) => (
                  <details key={item.q} className="jsc-faq-item">
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </>
      )}

      {subpage === "daftar" && (
        <>
          <SubPageHeader
            kicker="PENDAFTARAN KREATOR AFILIASI"
            title="Gabung Jaringan Kreator JSC."
            desc="Lengkapi informasi singkat akun TikTok dan kategori kontenmu. Ringkasan disusun langsung di perangkatmu untuk dikirim ke tim JSC."
          />
          <div className="wrap">
            <section className="jsc-section jsc-section-tight jsc-form-wrap">
              <Form kind="jsc" />
            </section>
          </div>
        </>
      )}

      {subpage === "seller" && (
        <>
          <SubPageHeader
            kicker="BRIEF BRAND & SELLER TIKTOK SHOP"
            title="Diskusikan Kampanye MCN & TAP."
            desc="Sampaikan kategori produk, tautan toko TikTok Shop, dan tujuan kampanye Anda. Tim bisnis JSC akan menindaklanjuti brief Anda."
          />
          <div className="wrap">
            <section className="jsc-section jsc-section-tight jsc-form-wrap">
              <Form kind="kolaborasi" defaultLayanan="MCN & TAP" />
            </section>
          </div>
        </>
      )}

      {/* Standalone Luxury Gold Footer with Compact Modern Return Button */}
      <footer className="jsc-footer">
        <div className="wrap">
          <div className="jsc-foot-grid">
            <div>
              <JscBrand size="lg" />
              <p>
                Business Agency MCN & TAP TikTok Shop di bawah naungan{" "}
                <strong>{company.name}</strong>.
              </p>
              <p className="jsc-foot-meta">
                {company.location} · {company.hours}
              </p>
              <div className="jsc-foot-home-wrap">
                <Link href="/" className="jsc-main-pill">
                  <img src="/icon.png" alt="" width="18" height="18" />
                  <span>Web Utama JEF Group</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div>
              <strong>Halaman JSC</strong>
              <Link href="/jsc">Beranda JSC</Link>
              <Link href="/jsc/kreator">Katalog Kreator</Link>
              <Link href="/jsc/ekosistem">Ekosistem TikTok Shop</Link>
              <Link href="/jsc/solusi">Solusi MCN & TAP</Link>
              <Link href="/jsc/alur">Alur Kerja & Studio</Link>
              <Link href="/jsc/faq">FAQ & Kontak</Link>
            </div>

            <div>
              <strong>Program & Brief</strong>
              <Link href="/jsc/daftar">Gabung Kreator Afiliasi</Link>
              <Link href="/jsc/seller">Kirim Brief Seller</Link>
              <Link href="/bisnis/solusi">Temukan Solusi Brand</Link>
            </div>

            <div>
              <strong>Kontak Resmi</strong>
              <a href={"mailto:" + agency}>{agency}</a>
              <a href={"mailto:" + business}>{business}</a>
              <a href={map} target="_blank" rel="noopener noreferrer">
                Google Maps Kantor
              </a>
            </div>
          </div>

          <div className="jsc-legal">
            <span>
              © 2026 JEF Social Commerce (JSC) · {company.name}
            </span>
            <Link href="/privasi">Privasi</Link>
            <Link href="/ketentuan">Ketentuan</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
