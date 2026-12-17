import { notFound } from "next/navigation";
import Link from "next/link";
import {
  pages,
  services,
  agency,
  business,
  map,
  groups,
  site,
  stories,
} from "../data";
import {
  Home,
  Services,
  Ecosystem,
  Cards,
  Team,
  Jobs,
  Action,
  Share,
} from "../ui";
import { Form, Finder } from "../forms";
type Props = { params: Promise<{ slug?: string[] }> };
export function generateStaticParams() {
  return Object.keys(pages).map((p) => ({ slug: p ? p.split("/") : [] }));
}
export async function generateMetadata({ params }: Props) {
  const path = "/" + ((await params).slug || []).join("/"),
    name = pages[path.slice(1)];
  const title =
    path === "/"
      ? "JEF Group • Creator Network & Creative Studio"
      : name + " | JEF Group";
  return {
    title,
    description:
      name +
      " — Jelajahi program kreator, produksi konten dan kolaborasi brand bersama PT. Juara Entertainment Film.",
    alternates: { canonical: site ? site + path : undefined },
    openGraph: { title, images: site ? [site + "/Kreator.webp"] : [] },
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
    if (!slug) return <Cards base={base} />;
    const e = groups[base].find((x) => x.slug === slug)!;
    return (
      <div className="detail">
        {e.image && <img alt={e.title} src={e.image} />}
        <div>
          <small>
            {[e.category, e.date, e.author].filter(Boolean).join(" • ")}
          </small>
          <h3>{e.desc}</h3>
          {e.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {base === "karya" && (
            <p>Arsip materi publikasi JEF Group. Acara ini telah berakhir.</p>
          )}
          <div className="actions">
            <Action
              href={
                base === "karya"
                  ? "/kolaborasi?layanan=" +
                    e.service +
                    "&karya=" +
                    encodeURIComponent(e.title)
                  : base === "cerita"
                    ? "/gabung"
                    : "/bisnis/" + services[e.service ?? 0].slug
              }
            >
              {base === "karya" ? "Bahas proyek serupa" : "Lihat program"}
            </Action>
            <Share />
          </div>
          <section>
            <Link className="accent" href={"/" + base}>
              ← {pages[base]}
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
              Tim Agency, Business Development & Creative, Human Capital,
              Finance serta Purchasing & GA bekerja bersama untuk mendukung
              kreator dan produksi kampanye.
            </p>
            <h3>Proses rekrutmen</h3>
            <p>
              Pilih posisi, cek kualifikasi dan ikuti petunjuk pada halaman
              lowongan. Tim Human Capital akan menghubungi kandidat untuk tahap
              seleksi berikutnya.
            </p>
          </>
        )}
        <Jobs slug={slug} />
      </>
    );
  if (path === "bisnis")
    return (
      <>
        <Services />
        <Links
          items={[
            ["Temukan layanan", "/bisnis/solusi"],
            ["Buat brief", "/kolaborasi"],
          ]}
        />
      </>
    );
  if (path === "bisnis/solusi")
    return (
      <>
        <Finder brand />
        <Links
          items={[
            ["Langsung buat brief", "/kolaborasi"],
            ["Lihat karya", "/karya"],
          ]}
        />
      </>
    );
  if (base === "bisnis") {
    const n = services.findIndex((s) => s.slug === slug),
      s = services[n];
    return (
      <>
        <small>{s.tag}</small>
        <p>{s.desc}</p>
        <div className="grid3">
          {s.steps.map((t, i) => (
            <div key={i} className={"panel c" + i}>
              <small>0{i + 1}</small>
              <p>{t}</p>
            </div>
          ))}
        </div>
        <details>
          <summary>{s.question}</summary>
          <p>{s.answer}</p>
        </details>
        <Links
          items={[
            ...(n < 2
              ? [
                  [
                    n ? "Gabung JSC" : "Gabung LIVE",
                    n ? "/gabung/jsc" : "/gabung/live",
                  ],
                ]
              : []),
            [
              n === 1 ? "Brief seller" : "Bahas campaign",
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
        <Ecosystem />
        <Links
          items={[
            ["Jadi mitra", "/mitra"],
            ["Bantuan kreator", "/bantuan"],
          ]}
        />
      </>
    );
  if (base === "agency" || base === "jsc")
    return (
      <>
        <p>
          {base === "jsc"
            ? "JSC menghubungkan kreator afiliasi dengan seller melalui konten produk di TikTok Shop."
            : pages[path] +
              " adalah bagian dari jaringan JEF Group. Diskusikan topik siaran, jadwal, kebutuhan pendampingan dan evaluasi LIVE dengan tim agency."}
        </p>
        <Links
          items={
            base === "jsc"
              ? [
                  ["Gabung afiliasi", "/gabung/jsc"],
                  ["Saya seller", "/kolaborasi?layanan=1"],
                ]
              : [
                  ["Gabung LIVE", "/gabung/live?agency=" + slug.toUpperCase()],
                  ["Kenali program", "/bisnis/creator-network"],
                  ["Hubungi tim", "mailto:" + agency],
                ]
          }
        />
      </>
    );
  if (path === "gabung")
    return (
      <>
        <Links
          items={[
            ["TikTok LIVE", "/gabung/live"],
            ["Afiliasi JSC", "/gabung/jsc"],
            ["Jadi mitra", "/mitra"],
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
            ? "Bangun komunitas lewat siaran rutin. Siapkan akun TikTok dan ceritakan pengalaman LIVE kamu."
            : "Buat konten produk bersama JEF Social Commerce. Ceritakan kategori konten dan pengalaman afiliasimu."}{" "}
          Tim akan meninjau profil dan menjelaskan syarat program setelah
          menerima email.
        </p>
        <Form kind={slug} />
      </>
    );
  if (path === "mitra")
    return (
      <>
        <p>
          Kembangkan komunitas kreator bersama JEF Group. Bicarakan kebutuhan
          operasional, pendampingan kreator dan evaluasi performa bersama tim
          Agency.
        </p>
        <details>
          <summary>Bagaimana proses kerja samanya?</summary>
          <p>
            Kirim profil agency, konsultasikan kebutuhan, lalu tinjau
            persyaratan, biaya dan insentif langsung bersama tim. Setelah
            verifikasi dan kesepakatan, lanjutkan ke orientasi, penetapan PIC
            dan evaluasi awal.
          </p>
        </details>
        <Form kind="mitra" />
      </>
    );
  if (path === "kolaborasi") return <Form kind={path} />;
  if (path === "tim") return <Team />;
  if (path === "tentang")
    return (
      <>
        <p>
          PT. Juara Entertainment Film (JEF Group) berbasis di Depok. Kami
          menghubungkan kreator dan brand melalui pendampingan TikTok LIVE,
          pemasaran produk, produksi konten dan kolaborasi KOL.
        </p>
        <Ecosystem />
        <Links
          items={[
            ["Kenali tim", "/tim"],
            ["Karier", "/karier"],
            ["Jadi mitra", "/mitra"],
          ]}
        />
      </>
    );
  if (path === "kontak" || path === "bantuan")
    return (
      <>
        {path === "bantuan" && (
          <>
            <details>
              <summary>Saya sudah bergabung dengan agency lain</summary>
              <p>
                Hubungi tim Agency dan sebutkan status kamu sebelum mengajukan
                perpindahan.
              </p>
            </details>
            <details>
              <summary>Saya membutuhkan bantuan akun LIVE</summary>
              <p>
                Hubungi PIC unit kamu atau kirim kronologi dan nama akun melalui
                email Agency. Jangan kirim kata sandi atau OTP.
              </p>
            </details>
          </>
        )}
        <div className="grid3">
          {[
            ["Agency & kreator", agency],
            ["Brand & seller", business],
          ].map(([t, email]) => (
            <div key={t} className="panel">
              <h3>{t}</h3>
              <a className="accent" href={"mailto:" + email}>
                {email} ↗
              </a>
            </div>
          ))}
          <div className="panel">
            <h3>Kantor</h3>
            <p>Sawangan, Depok, Jawa Barat</p>
            <a className="accent" href={map}>
              Google Maps ↗
            </a>
          </div>
        </div>
      </>
    );
  if (path === "privasi")
    return (
      <>
        <p>
          Formulir menyusun ringkasan sementara di browser Anda. Situs ini tidak
          menyimpan isian dalam basis data. Menyalin ringkasan akan menaruh
          isinya di papan klip perangkat.
        </p>
        <p>
          Jika Anda mengirim email, tim JEF menerima data yang Anda sertakan
          untuk menindaklanjuti permintaan Anda. Penyedia hosting dapat mencatat
          informasi teknis kunjungan. Layanan eksternal seperti email dan peta
          memiliki kebijakan masing-masing.
        </p>
        <p>
          Jangan sertakan OTP, kata sandi, rekening atau dokumen identitas.
          Hubungi tim untuk meminta koreksi atau penghapusan informasi yang
          telah dikirim.
        </p>
        <Action href="/kontak">Kontak JEF</Action>
      </>
    );
  return (
    <>
      <p>
        Situs PT. Juara Entertainment Film menyediakan informasi program kreator
        dan layanan bisnis. Pengajuan minat tidak menjamin penerimaan,
        penghasilan, ketersediaan jadwal atau kerja sama.
      </p>
      <p>
        Ketentuan program dan ruang lingkup pekerjaan dikonfirmasi bersama tim
        terkait. Materi arsip tidak merupakan penawaran aktif. Minta izin
        pemilik hak sebelum menggunakan materi situs.
      </p>
      <Action href="/kontak">Hubungi tim</Action>
    </>
  );
}
export default async function Page({ params }: Props) {
  const path = ((await params).slug || []).join("/");
  if (!Object.hasOwn(pages, path)) notFound();
  if (!path) return <Home />;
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
