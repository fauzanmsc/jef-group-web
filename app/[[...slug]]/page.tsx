import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import {
  pages,
  services,
  agency,
  business,
  map,
  groups,
  site,
  company,
  units,
  perks,
  faqs,
} from "../data";
import {
  Home,
  Services,
  Ecosystem,
  Cards,
  Team,
  TeamPreview,
  Jobs,
  Action,
  Share,
  FaqList,
} from "../ui";
import { Form, Finder } from "../forms";
import { JscSubsite } from "../jsc-subsite";

type Props = { params: Promise<{ slug?: string[] }> };

export function generateStaticParams() {
  return Object.keys(pages).map((p) => ({ slug: p ? p.split("/") : [] }));
}

export async function generateMetadata({ params }: Props) {
  const path = "/" + ((await params).slug || []).join("/"),
    key = path.slice(1),
    name = pages[key] || "Beranda",
    [base, slug] = key.split("/");

  const entry = groups[base]?.find((x) => x.slug === slug);
  const service =
    base === "bisnis" && slug
      ? services.find((s) => s.slug === slug)
      : undefined;
  const unit = units[key];

  const isHome = path === "/";
  const isJsc =
    key === "jsc" || key.startsWith("jsc/") || key === "bisnis/mcn-tap";
  const jscSub = key.startsWith("jsc/") ? key.slice(4) : "";

  const title = isHome
    ? "JEF Group | TikTok LIVE Creator Network & Creative Studio"
    : isJsc
      ? jscSub
        ? `${name} | JEF Social Commerce (JSC)`
        : "JEF Social Commerce (JSC) | Agency MCN & TAP TikTok Shop"
      : `${name} | JEF Group`;

  const description = isHome
    ? "JEF Group (PT. Juara Entertainment Film) menghubungkan kreator dan brand melalui jaringan TikTok LIVE Entertainment, social commerce TikTok Shop, produksi studio kreatif, dan kolaborasi KOL."
    : isJsc
      ? jscSub
        ? `${name} di JEF Social Commerce (JSC). Pelajari program MCN & TAP TikTok Shop, kurasi sampel, video keranjang kuning, dan live selling bersama JSC.`
        : "Website resmi JEF Social Commerce (JSC), bisnis agency MCN & TAP TikTok Shop yang menghubungkan kreator afiliasi dan seller lewat konten produk dan live selling."
      : entry?.desc ||
        service?.desc ||
        unit?.summary ||
        `${name} di JEF Group. Jelajahi program kreator TikTok LIVE, social commerce JSC, produksi studio kreatif, dan kolaborasi brand bersama PT. Juara Entertainment Film.`;

  const ogSection = isHome
    ? "TIKTOK LIVE ENTERTAINMENT"
    : isJsc
      ? jscSub
        ? "JEF SOCIAL COMMERCE · " + name.toUpperCase()
        : "JEF SOCIAL COMMERCE · MCN & TAP"
      : entry?.category ||
        service?.tag ||
        unit?.badge ||
        (base && pages[base] ? pages[base] : "JEF GROUP");

  const ogTitle = isHome
    ? "Kreator Tumbuh. Brand Melesat."
    : isJsc
      ? jscSub
        ? name
        : "JEF Social Commerce (JSC)"
      : name;

  const ogParams = new URLSearchParams({
    title: ogTitle,
    section: ogSection,
    desc: description,
  });
  if (isJsc) ogParams.set("brand", "jsc");
  const ogImageUrl = "/api/og?" + ogParams.toString();

  return {
    title,
    description,
    ...(isJsc
      ? {
          icons: {
            icon: "/images/logo/logomark-jsc.png",
            shortcut: "/images/logo/logomark-jsc.png",
            apple: "/images/logo/logomark-jsc.png",
          },
        }
      : {}),
    alternates: { canonical: site ? site + path : undefined },
    openGraph: {
      title,
      description,
      siteName: isJsc ? "JEF Social Commerce (JSC)" : "JEF Group",
      locale: "id_ID",
      type: entry ? "article" : "website",
      url: site ? site + path : path,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

function Links({ items }: { items: string[][] }) {
  return (
    <div className="actions">
      {items.map(([text, url], i) => (
        <Action key={url} href={url} alt={i > 0}>
          {text}
        </Action>
      ))}
    </div>
  );
}

function Body({ path }: { path: string }) {
  const [base, slug] = path.split("/");

  if (groups[base]) {
    if (!slug) {
      const intro =
        base === "karya"
          ? "Arsip materi visual, publikasi kompetisi TikTok LIVE, dan aktivasi komunitas yang dikerjakan oleh tim JEF Group."
          : base === "cerita"
            ? "Pelajari pola pertumbuhan kreator, format siaran interaktif, serta pendekatan social commerce di dalam ekosistem JEF Group."
            : "Artikel taktis seputar strategi TikTok LIVE, teknis pencahayaan studio, afiliasi TikTok Shop, dan panduan kolaborasi brand.";
      return (
        <>
          <p>{intro}</p>
          <Cards base={base} />
        </>
      );
    }

    const e = groups[base].find((x) => x.slug === slug)!;
    return (
      <div className="detail">
        {e.image && <img alt={e.title} src={e.image} />}
        <div>
          <small>
            {[e.category, e.date, e.readTime, e.author]
              .filter(Boolean)
              .join(" • ")}
          </small>
          <h3>{e.desc}</h3>
          {e.highlights && e.highlights.length > 0 && (
            <div className="panel" style={{ margin: "20px 0" }}>
              <small>Poin Utama</small>
              <ul className="check-list">
                {e.highlights.map((h) => (
                  <li key={h}>
                    <CheckCircle2 size={17} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {e.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {base === "karya" && (
            <p>
              <em>Catatan:</em> Arsip materi publikasi JEF Group. Acara ini
              telah selesai dilaksanakan dan ditampilkan sebagai referensi
              format.
            </p>
          )}
          <div className="actions">
            <Action
              href={
                base === "karya"
                  ? "/kolaborasi?layanan=" +
                    (e.service ?? 0) +
                    "&karya=" +
                    encodeURIComponent(e.title)
                  : base === "cerita"
                    ? "/gabung"
                    : "/bisnis/" + services[e.service ?? 0].slug
              }
            >
              {base === "karya"
                ? "Bahas proyek serupa"
                : base === "cerita"
                  ? "Gabung program JEF"
                  : "Lihat layanan terkait"}
            </Action>
            <Share />
          </div>
          <section style={{ marginTop: 36 }}>
            <Link className="accent" href={"/" + base}>
              ← Kembali ke {pages[base]}
            </Link>
          </section>
        </div>
      </div>
    );
  }

  if (base === "karier")
    return (
      <>
        {!slug && (
          <>
            <p>
              Di balik setiap siaran LIVE yang ramai dan kampanye brand yang
              rapi, ada tim lintas fungsi (Agency, Business Development &
              Creative, JSC, Human Capital, Finance serta Purchasing & GA) yang
              saling menguatkan.
            </p>
            <section style={{ margin: "36px 0" }}>
              <small>
                <i />
                Budaya Kerja
              </small>
              <h2 style={{ marginTop: 10 }}>Kenapa berkarya di JEF Group?</h2>
              <div className="grid2" style={{ marginTop: 22 }}>
                {perks.map((perk) => (
                  <div className="panel" key={perk.title}>
                    <h3>{perk.title}</h3>
                    <p>{perk.desc}</p>
                  </div>
                ))}
              </div>
            </section>
            <section style={{ margin: "36px 0" }}>
              <small>
                <i />
                Tahapan Seleksi
              </small>
              <h2 style={{ marginTop: 10 }}>Proses rekrutmen</h2>
              <div className="grid3">
                {[
                  [
                    "01",
                    "Pengajuan Profil",
                    "Pilih posisi yang terbuka, tinjau kualifikasi, dan kirim CV atau portofolio sesuai petunjuk lowongan.",
                  ],
                  [
                    "02",
                    "Diskusi & Studi Kasus",
                    "Kandidat terpilih akan dihubungi tim Human Capital untuk wawancara serta sesi diskusi peran bersama lead divisi.",
                  ],
                  [
                    "03",
                    "Penawaran & Onboarding",
                    "Penyelarasan peran, ekspektasi kerja, serta orientasi lintas unit di PT. Juara Entertainment Film.",
                  ],
                ].map(([num, title, desc]) => (
                  <div className="step-card" key={num}>
                    <span className="step-num">{num}</span>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
        <Jobs slug={slug} />
      </>
    );

  if (path === "bisnis")
    return (
      <>
        <p>
          Empat pilar layanan JEF Group dirancang saling melengkapi, mulai dari
          pengembangan kreator TikTok LIVE, aktivasi penjualan TikTok Shop,
          produksi konten studio, hingga pengelolaan kampanye KOL.
        </p>
        <div style={{ marginTop: 28 }}>
          <Services />
        </div>
        <Links
          items={[
            ["Temukan layanan yang tepat", "/bisnis/solusi"],
            ["Langsung buat brief", "/kolaborasi"],
          ]}
        />
      </>
    );

  if (path === "bisnis/solusi")
    return (
      <>
        <p>
          Belum yakin layanan mana yang paling sesuai untuk tujuan brand atau
          toko Anda? Jawab satu pertanyaan singkat di bawah untuk mendapatkan
          rekomendasi jalur kolaborasi.
        </p>
        <Finder brand />
        <Links
          items={[
            ["Langsung buat brief", "/kolaborasi"],
            ["Lihat arsip karya", "/karya"],
          ]}
        />
      </>
    );

  if (base === "bisnis") {
    const n = services.findIndex((s) => s.slug === slug),
      s = services[n];
    return (
      <>
        <small>
          <i />
          {s.tag}
        </small>
        <p>{s.longDesc}</p>

        <div className="grid2" style={{ margin: "30px 0" }}>
          <div className="panel">
            <small>Cocok Untuk</small>
            <h3>Siapa yang paling tepat?</h3>
            <ul className="check-list">
              {s.forWhom.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <small>Ruang Lingkup</small>
            <h3>Yang kamu dapatkan</h3>
            <ul className="check-list">
              {s.deliverables.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 style={{ marginTop: 40 }}>Alur pelaksanaan</h2>
        <div className="grid3">
          {s.steps.map((t, i) => (
            <div key={i} className="step-card">
              <span className="step-num">0{i + 1}</span>
              <p>{t}</p>
            </div>
          ))}
        </div>

        <h2 style={{ marginTop: 40 }}>Pertanyaan umum</h2>
        <FaqList items={s.faqs} />

        <Links
          items={[
            ...(n < 2
              ? [
                  [
                    n ? "Gabung Afiliasi JSC" : "Gabung TikTok LIVE",
                    n ? "/gabung/jsc" : "/gabung/live",
                  ],
                ]
              : []),
            [
              n === 1 ? "Kirim brief seller" : "Diskusikan campaign",
              "/kolaborasi?layanan=" + n,
            ],
            ["Lihat karya", "/karya"],
          ]}
        />
      </>
    );
  }

  if (path === "agency")
    return (
      <>
        <p>
          Jaringan JEF Group menaungi FAMES Agency, TEMA Agency, dan JEF Social
          Commerce (JSC) untuk mendampingi pertumbuhan kreator TikTok LIVE,
          kreator afiliasi, serta mitra sub-agency di seluruh Indonesia.
        </p>
        <Ecosystem />
        <Links
          items={[
            ["Gabung sebagai kreator", "/gabung"],
            ["Jadi mitra sub-agency", "/mitra"],
            ["Bantuan kreator", "/bantuan"],
          ]}
        />
      </>
    );

  if (base === "agency" || base === "jsc") {
    const u = units[path];
    return (
      <>
        <small>
          <i />
          {u.badge}
        </small>
        <h2 style={{ marginTop: 12, maxWidth: "24ch" }}>{u.headline}</h2>
        <p>{u.summary}</p>

        <div className="grid3" style={{ marginTop: 30 }}>
          <div className="panel">
            <small>Fokus Program</small>
            <h3>Arah pendampingan</h3>
            <ul className="check-list">
              {u.focus.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <small>Manfaat</small>
            <h3>Dukungan yang diterima</h3>
            <ul className="check-list">
              {u.benefits.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <small>Kesiapan Awal</small>
            <h3>Kriteria dasar</h3>
            <ul className="check-list">
              {u.criteria.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Links
          items={[
            u.ctaPrimary,
            u.ctaSecondary,
            ["Hubungi tim Agency", "mailto:" + agency],
          ]}
        />
      </>
    );
  }

  if (path === "gabung")
    return (
      <>
        <p>
          Pilih jalur program yang sesuai dengan fokus kontenmu di TikTok, baik
          siaran langsung LIVE, ulasan produk TikTok Shop, maupun pengelolaan
          komunitas sub-agency.
        </p>
        <Links
          items={[
            ["TikTok LIVE (FAMES / TEMA)", "/gabung/live"],
            ["Afiliasi TikTok Shop (JSC)", "/gabung/jsc"],
            ["Jadi mitra sub-agency", "/mitra"],
          ]}
        />
        <Finder />
      </>
    );

  if (base === "gabung")
    return (
      <>
        <p>
          {slug === "live"
            ? "Bangun komunitas loyal lewat siaran TikTok LIVE yang konsisten. Siapkan nama akun TikTok dan ceritakan pengalaman LIVE kamu."
            : "Monetisasi konten produk bersama JEF Social Commerce (JSC). Ceritakan kategori konten dan status afiliasimu."}{" "}
          Tim akan meninjau profil dan menjelaskan detail program setelah
          menerima email kamu.
        </p>
        <Form kind={slug} />
      </>
    );

  if (path === "mitra")
    return (
      <>
        <p>
          Kembangkan komunitas kreator di kotamu bersama jaringan JEF Group.
          Diskusikan dukungan operasional, sistem pendampingan kreator, serta
          evaluasi performa bersama tim Agency kami.
        </p>
        <details>
          <summary>Bagaimana proses kerja sama sub-agency berjalan?</summary>
          <p>
            Kirim profil singkat komunitas atau agency kamu, jadwalkan sesi
            konsultasi kebutuhan, lalu tinjau persyaratan, dukungan operasional,
            dan skema kerja sama langsung bersama tim. Setelah verifikasi dan
            kesepakatan, kita lanjutkan ke tahap orientasi, penetapan PIC, dan
            evaluasi awal.
          </p>
        </details>
        <Form kind="mitra" />
      </>
    );

  if (path === "kolaborasi")
    return (
      <>
        <p>
          Ceritakan tujuan kampanye, produk, dan jadwal tayang Anda. Formulir
          ini akan menyusun ringkasan brief rapi untuk dikirim langsung ke tim
          Business Development JEF Group.
        </p>
        <Form kind={path} />
      </>
    );

  if (path === "tim")
    return (
      <>
        <p>
          Kenali pimpinan dan para lead lintas divisi yang menggerakkan{" "}
          {company.name}, mulai dari pendampingan kreator TikTok LIVE,
          operasional TikTok Shop JSC, produksi Creative Studio, hingga
          kolaborasi brand.
        </p>
        <Team />
        <div className="cta-panel" style={{ marginTop: 48 }}>
          <small>
            <i />
            Berkarya Bersama Kami
          </small>
          <h2 style={{ marginTop: 10 }}>
            Ingin bergabung di balik layar JEF Group?
          </h2>
          <p>
            Lihat peluang karier atau kirim profilmu untuk berkenalan dengan tim
            Human Capital kami.
          </p>
          <Links
            items={[
              ["Lihat peluang karier", "/karier"],
              ["Hubungi tim JEF", "/kontak"],
            ]}
          />
        </div>
      </>
    );

  if (path === "tentang")
    return (
      <>
        <p>
          <strong>{company.name} (JEF Group)</strong> berbasis di{" "}
          {company.location}. {company.tagline} Kami membangun jembatan yang
          saling menguntungkan antara talenta kreator Indonesia dan brand yang
          ingin bertumbuh di era video pendek dan siaran langsung.
        </p>

        <div className="grid2" style={{ margin: "34px 0" }}>
          <div className="panel">
            <small>Visi Kami</small>
            <h3>Arah jangka panjang</h3>
            <p>{company.vision}</p>
          </div>
          <div className="panel">
            <small>Misi Kami</small>
            <h3>Fokus eksekusi harian</h3>
            <ul className="check-list">
              {company.missions.map((m) => (
                <li key={m}>
                  <CheckCircle2 size={17} />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section style={{ margin: "52px 0" }}>
          <small>
            <i />
            Nilai Utama
          </small>
          <h2 style={{ marginTop: 10 }}>Prinsip kerja di JEF Group</h2>
          <div className="steps-grid" style={{ marginTop: 22 }}>
            {company.values.map((v, idx) => (
              <div className="step-card" key={v.title}>
                <span className="step-num">0{idx + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ margin: "52px 0" }}>
          <small>
            <i />
            Struktur Divisi
          </small>
          <h2 style={{ marginTop: 10 }}>Enam fungsi yang saling terhubung</h2>
          <div className="grid3">
            {company.divisions.map((d) => (
              <div className="panel" key={d.name}>
                <h3>{d.name}</h3>
                <p>{d.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <Ecosystem />

        <section className="banner" style={{ margin: "52px 0" }}>
          <div>
            <small>Tim JEF Group</small>
            <h2>Digerakkan oleh tim yang paham panggung kreator.</h2>
            <p>
              Lihat profil lengkap pimpinan dan para lead divisi yang mengawal
              operasional studio dan jaringan kreator kami.
            </p>
            <Links
              items={[
                ["Lihat semua profil tim", "/tim"],
                ["Peluang karier", "/karier"],
              ]}
            />
          </div>
          <TeamPreview />
        </section>
      </>
    );

  if (path === "kontak" || path === "bantuan")
    return (
      <>
        <p>
          {path === "bantuan"
            ? "Temukan jawaban cepat seputar status keanggotaan agency, kendala operasional akun LIVE, serta saluran resmi menghubungi tim JEF."
            : "Pilih saluran kontak yang paling sesuai dengan kebutuhan Anda agar pesan dapat langsung ditindaklanjuti oleh tim terkait."}
        </p>
        {path === "bantuan" && (
          <div style={{ margin: "24px 0 34px" }}>
            <FaqList
              items={[
                {
                  q: "Saya sudah bergabung dengan agency lain, apakah bisa pindah?",
                  a: "Hubungi tim Agency kami terlebih dahulu dan sampaikan status keanggotaan kamu secara terbuka sebelum mengajukan perpindahan agar prosedur berjalan sesuai ketentuan platform.",
                },
                {
                  q: "Saya membutuhkan bantuan kendala akun TikTok LIVE",
                  a: "Hubungi PIC unit kamu atau kirim kronologi singkat beserta nama akun (@username) melalui email Agency. Jangan pernah mengirimkan kata sandi atau kode OTP kepada siapa pun.",
                },
                ...faqs.slice(0, 3),
              ]}
            />
          </div>
        )}
        <div className="grid3">
          <div className="panel">
            <small>Kreator & Mitra</small>
            <h3>Agency & Talent</h3>
            <p>
              Untuk pendaftaran kreator LIVE, afiliasi JSC, bantuan akun, dan
              kemitraan sub-agency.
            </p>
            <a className="accent" href={"mailto:" + agency}>
              {agency} ↗
            </a>
          </div>
          <div className="panel">
            <small>Brand & Seller</small>
            <h3>Business Development</h3>
            <p>
              Untuk brief kampanye KOL, kolaborasi seller TikTok Shop, dan
              produksi Creative Studio.
            </p>
            <a className="accent" href={"mailto:" + business}>
              {business} ↗
            </a>
          </div>
          <div className="panel">
            <small>Kantor & Studio</small>
            <h3>Lokasi Operasional</h3>
            <p>
              {company.location}
              <br />
              {company.hours}
            </p>
            <a
              className="accent"
              href={map}
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka Google Maps ↗
            </a>
          </div>
        </div>
      </>
    );

  if (path === "privasi")
    return (
      <>
        <div className="panel">
          <p>
            Formulir pada situs ini menyusun ringkasan sementara secara lokal di
            browser Anda. Situs ini tidak menyimpan isian formulir ke dalam
            basis data server. Menekan tombol salin akan menempatkan teks
            ringkasan ke papan klip perangkat Anda.
          </p>
          <p>
            Jika Anda mengirim email ke tim JEF, kami hanya menerima informasi
            yang Anda sertakan secara sadar untuk menindaklanjuti permintaan
            tersebut. Penyedia hosting dapat mencatat informasi teknis kunjungan
            standar. Layanan eksternal seperti aplikasi email dan peta tunduk
            pada kebijakan privasi masing-masing.
          </p>
          <p>
            Demi keamanan, jangan pernah menyertakan kode OTP, kata sandi akun,
            nomor rekening pribadi, atau dokumen identitas pada formulir maupun
            email awal. Hubungi tim kami apabila Anda ingin meminta koreksi atau
            penghapusan informasi yang pernah dikirimkan.
          </p>
        </div>
        <Action href="/kontak">Hubungi JEF</Action>
      </>
    );

  return (
    <>
      <div className="panel">
        <p>
          Situs resmi PT. Juara Entertainment Film (JEF Group) menyediakan
          informasi mengenai program pendampingan kreator, jaringan agency, dan
          layanan kreatif bisnis. Pengajuan minat melalui ringkasan formulir
          tidak otomatis menjamin penerimaan program, besaran penghasilan,
          ketersediaan jadwal, maupun kerja sama komersial.
        </p>
        <p>
          Seluruh ketentuan program, ruang lingkup pekerjaan, komisi, dan jadwal
          eksekusi dikonfirmasi secara tertulis bersama tim terkait. Materi
          arsip acara dan publikasi terdahulu ditampilkan sebagai referensi
          format dan bukan merupakan penawaran acara aktif. Mohon hubungi tim
          kami sebelum menggunakan kembali materi visual milik JEF Group.
        </p>
      </div>
      <Action href="/kontak">Hubungi tim</Action>
    </>
  );
}

export default async function Page({ params }: Props) {
  const path = ((await params).slug || []).join("/");
  if (!Object.hasOwn(pages, path)) notFound();
  if (!path) return <Home />;
  if (path === "jsc" || path === "bisnis/mcn-tap") return <JscSubsite />;
  if (path.startsWith("jsc/"))
    return <JscSubsite subpage={path.slice(4)} />;
  return (
    <div className="wrap inner">
      <div className="crumb">
        <Link href="/">Beranda</Link> /{" "}
        {path.includes("/") && (
          <>
            <Link href={"/" + path.split("/")[0]}>
              {pages[path.split("/")[0]]}
            </Link>{" "}
            /{" "}
          </>
        )}
        {pages[path]}
      </div>
      <h1>{pages[path]}</h1>
      <Body path={path} />
    </div>
  );
}
