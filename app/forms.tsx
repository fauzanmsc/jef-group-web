"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { agency, business, services, works } from "./data";
import Link from "next/link";
import { Action } from "./ui";
export function Finder({ brand = false }: { brand?: boolean }) {
  const [p, set] = useState<number[]>([]),
    [answers, change] = useState(["", "", ""]);
  const choices = brand
    ? [
        "Kampanye bersama kreator LIVE",
        "Penjualan TikTok Shop",
        "Produksi video",
        "Brand awareness bersama KOL",
        "Belum menentukan strategi",
      ]
    : [
        "Rutin siaran LIVE",
        "Membuat konten produk",
        "Keduanya atau belum yakin",
        "Mengelola tim kreator",
      ];
  let n = p[0],
    consult = answers[2] === "Ingin pindah agency" && n === 0;
  const url = brand
    ? "/kolaborasi?layanan=" + p.join(",")
    : consult
      ? "/bantuan"
      : n === 0
        ? "/gabung/live?" +
          new URLSearchParams({
            pengalaman: answers[0],
            durasi: answers[1],
            status: answers[2],
          })
        : n === 1
          ? "/gabung/jsc?" + new URLSearchParams({ afiliasi: answers[0] })
          : n === 3
            ? "/mitra"
            : "/kontak";
  return (
    <div className="panel">
      <h3>{brand ? "Apa tujuan bisnis Anda?" : "Kamu ingin fokus ke mana?"}</h3>
      <p>
        {brand
          ? "Pilih satu atau beberapa kebutuhan."
          : "Pilih tujuan untuk melihat saran program. Kamu bebas melewati pertanyaan tambahan."}
      </p>
      <div className="options">
        {choices.map((c, i) => (
          <button
            key={i}
            aria-pressed={p.includes(i)}
            onClick={() => {
              change(["", "", ""]);
              set(
                brand && i !== 4
                  ? p.includes(i)
                    ? p.filter((v) => v !== i)
                    : [...p.filter((v) => v !== 4), i]
                  : [i],
              );
            }}
          >
            {c}
          </button>
        ))}
      </div>
      {!brand &&
        n < 2 &&
        (n === 0
          ? [
              ["Pengalaman LIVE", "Belum pernah", "Pernah", "Rutin"],
              [
                "Durasi rata-rata",
                "Di bawah 1 jam",
                "1–2 jam",
                "Lebih dari 2 jam",
              ],
              [
                "Status agency",
                "Belum bergabung",
                "Sudah bergabung",
                "Ingin pindah agency",
              ],
            ]
          : [["Status afiliasi", "Belum aktif", "Sudah aktif"]]
        ).map(([q, ...opts], i) => (
          <label key={q}>
            {q}
            <select
              value={answers[i]}
              onChange={(e) =>
                change(answers.map((v, k) => (i === k ? e.target.value : v)))
              }
            >
              <option value="">Lewati</option>
              {opts.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ))}
      {p.length > 0 && (
        <div aria-live="polite">
          <h3>
            {brand
              ? p.length > 1 || n === 4
                ? "Konsultasi bersama BDC"
                : services[n].title
              : consult
                ? "Konsultasi perpindahan agency"
                : [
                    "Creator Network",
                    "JEF Social Commerce",
                    "LIVE atau afiliasi?",
                    "Kemitraan sub-agency",
                  ][n]}
          </h3>
          <p>
            {brand
              ? p.length > 1
                ? "Kami rangkum semua kebutuhan dalam satu brief."
                : services[n]?.desc || "Mulai dengan menyampaikan tujuan utama."
              : consult
                ? "Diskusikan status keanggotaan dengan tim lebih dulu."
                : [
                    "Bangun komunitas lewat interaksi langsung.",
                    "Pilih produk dan buat konten afiliasi.",
                    "LIVE berfokus pada interaksi langsung. JSC mendampingi pembuatan konten produk.",
                    "Kenali dukungan untuk pengelola komunitas.",
                  ][n]}
          </p>
          <div className="actions">
            <Action href={url}>
              {brand
                ? "Lanjut ke brief"
                : consult || n === 2
                  ? "Konsultasi"
                  : "Lanjutkan"}
            </Action>
            <button
              onClick={() => {
                set([]);
                change(["", "", ""]);
              }}
            >
              Ulangi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
type Field = [string, string, string?, string[]?];
const status = [
  "Belum bergabung",
  "Sudah bergabung",
  "Ingin pindah agency",
  "Belum tahu",
];
let pending: {
  target: string;
  contact: Record<string, string>;
  until: number;
} | null = null;
export function Form({
  kind,
  defaultLayanan,
}: {
  kind: string;
  defaultLayanan?: string;
}) {
  const router = useRouter();
  function switchProgram() {
    if (
      !confirm(
        "Ganti program? Nama, akun dan nomor tetap terisi. Jawaban khusus program ini akan dihapus.",
      )
    )
      return;
    const contact = {
      nama: data.nama || "",
      akun: data.akun || "",
      hp: data.hp || "",
    };
    const target = live ? "jsc" : "live";
    // Transfer sekali dalam memori tab. Tidak ditulis ke URL atau penyimpanan browser.
    pending = { target, contact, until: Date.now() + 15000 };
    setTimeout(() => {
      if (pending?.contact === contact) pending = null;
    }, 15000);
    router.push("/gabung/" + target);
  }
  const live = kind === "live",
    creator = live || kind === "jsc",
    partner = kind === "mitra",
    brand = kind === "kolaborasi";
  const [data, save] = useState<Record<string, string>>({}),
    [step, go] = useState(0),
    [notice, set] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(location.search),
      d: Record<string, string> = {};
    for (const k of [
      "agency",
      "pengalaman",
      "durasi",
      "status",
      "afiliasi",
      "karya",
    ])
      if (q.get(k)) d[k] = q.get(k)!.slice(0, 100);
    if (brand)
      d.layanan =
        q
          .get("layanan")
          ?.split(",")
          .filter((v) => /^[0-3]$/.test(v))
          .map((v) => services[Number(v)].title)
          .join(", ") ||
        defaultLayanan ||
        "Konsultasi";
    if (pending && pending.target === kind && pending.until > Date.now())
      Object.assign(d, pending.contact);
    pending = null;
    go(0);
    set("");
    save(d);
  }, [brand, kind]);
  const seller = data.layanan === services[1].title;
  const address = brand ? business : agency;
  const common: Field[] = creator
    ? [
        ["nama", "Nama panggilan"],
        ["akun", "Akun TikTok (@nama atau URL profil)"],
        ["hp", "WhatsApp", "tel"],
      ]
    : partner
      ? [
          ["unit", "Nama agency"],
          ["nama", "Nama PIC"],
          ["hp", "WhatsApp", "tel"],
          ["kota", "Kota"],
        ]
      : [
          ["nama", "Nama"],
          ["unit", "Nama bisnis"],
          ["email", "Email kerja", "email"],
        ];
  const extra: Field[] = live
    ? [
        [
          "pengalaman",
          "Pengalaman LIVE",
          "",
          ["Belum pernah", "Pernah", "Rutin"],
        ],
        ["status", "Status agency", "", status],
        ["durasi", "Durasi rata-rata (opsional)"],
        ["jadwal", "Jadwal LIVE (opsional)"],
        [
          "agency",
          "Preferensi agency (opsional)",
          "",
          ["FAMES", "TEMA", "Belum memilih"],
        ],
      ]
    : creator
      ? [
          ["kategori", "Kategori konten"],
          [
            "afiliasi",
            "Status afiliasi",
            "",
            ["Belum aktif", "Sudah aktif", "Belum tahu"],
          ],
          ["video", "Tautan video produk (opsional)", "url"],
        ]
      : partner
        ? [
            ["kebutuhan", "Kebutuhan kemitraan", "area"],
            ["jumlah", "Jumlah kreator aktif (opsional)", "number"],
            [
              "waktu",
              "Usulan jadwal konsultasi WIB (opsional)",
              "datetime-local",
            ],
          ]
        : [
            ["layanan", "Layanan", "multi"],
            ...(seller
              ? ([
                  ["produk", "Kategori produk"],
                  ["toko", "URL toko (opsional)", "url"],
                ] as Field[])
              : []),
            ["tujuan", "Tujuan utama"],
            ["brief", "Ringkasan kebutuhan", "area"],
            [
              "karya",
              "Referensi karya (opsional)",
              "",
              works.map((w) => w.title),
            ],
            ["budget", "Anggaran (opsional)"],
            ["tanggal", "Target tayang (opsional)", "date"],
          ];
  const title = live
    ? "Pendaftaran LIVE"
    : creator
      ? "Pendaftaran JSC"
      : partner
        ? "Kemitraan sub-agency"
        : "Brief " + data.layanan;
  const summary = [
    title,
    ...[...common, ...extra]
      .filter(([k]) => data[k])
      .map(([k, l]) => l + ": " + data[k]),
  ].join("\n");
  function put(k: string, v: string) {
    save((prev) => ({ ...prev, [k]: v }));
  }
  function move(n: number) {
    go(n);
    set("");
    document.getElementById("flow")?.scrollIntoView({ block: "start" });
  }
  function field([k, l, t, opts]: Field) {
    let required = !l.includes("opsional"),
      value = data[k] || "";
    if (t === "multi")
      return (
        <fieldset key={k}>
          <legend>Layanan yang dibutuhkan</legend>
          <div className="options">
            {[...services.map((s) => s.title), "Konsultasi"].map((v) => (
              <button
                type="button"
                key={v}
                aria-pressed={value.split(", ").includes(v)}
                onClick={() => {
                  let selected = value
                    .split(", ")
                    .filter((x) => x && x !== "Konsultasi");
                  put(
                    k,
                    v === "Konsultasi"
                      ? "Konsultasi"
                      : (selected.includes(v)
                          ? selected.filter((x) => x !== v)
                          : [...selected, v]
                        ).join(", ") || "Konsultasi",
                  );
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </fieldset>
      );
    return (
      <label key={k}>
        {l}
        {opts ? (
          <select
            required={required}
            value={value}
            onChange={(e) => put(k, e.target.value)}
          >
            <option value="">Pilih</option>
            {opts.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        ) : t === "area" ? (
          <textarea
            maxLength={1000}
            rows={4}
            required={required}
            value={value}
            onChange={(e) => put(k, e.target.value)}
          />
        ) : (
          <input
            maxLength={150}
            min={t === "number" ? 0 : undefined}
            type={t || "text"}
            required={required}
            value={value}
            onChange={(e) => put(k, e.target.value)}
          />
        )}
      </label>
    );
  }
  return (
    <div className="panel flow" id="flow">
      <small>Langkah {step + 1} / 3</small>
      <h3>
        {["Informasi kontak", "Detail kebutuhan", "Tinjau ringkasan"][step]}
      </h3>
      <p>
        Isian dibuat di perangkat Anda. Salin ringkasan dan kirim melalui email
        untuk menghubungi tim JEF.
      </p>
      {step < 2 ? (
        <form
          key={step}
          onSubmit={(e) => {
            e.preventDefault();
            for (const [k, l] of step ? extra : common)
              if (!l.includes("opsional") && !data[k]?.trim()) {
                set("Lengkapi " + l);
                return;
              }
            if (!step && creator) {
              const raw = data.akun.trim();
              if (
                !/^(?:(?:https?:\/\/)?(?:www\.)?tiktok\.com\/@[\w.]{2,24}\/?(?:\?.*)?|@?[\w.]{2,24})$/i.test(
                  raw,
                )
              ) {
                set("Masukkan @nama atau tautan profil TikTok.");
                return;
              }
              const u = raw
                .replace(/^(https?:\/\/)?(www\.)?tiktok\.com\/@/i, "")
                .replace(/^@/, "")
                .split(/[/?#]/)[0];
              if (!/^[\w.]{2,24}$/.test(u)) {
                set("Periksa nama akun TikTok. Gunakan @nama.");
                return;
              }
              put("akun", "@" + u);
            }
            if (!step && !brand) {
              const hp = data.hp.replace(/[\s()-]/g, "").replace(/^0/, "+62");
              if (!/^\+628\d{7,12}$/.test(hp)) {
                set("Gunakan nomor WhatsApp berawalan 08 atau +628.");
                return;
              }
              put("hp", hp);
            }
            move(step + 1);
          }}
        >
          {(step ? extra : common).map(field)}
          {step === 1 && (
            <>
              <p>
                {live
                  ? "Pilihan agency menunggu konfirmasi tim."
                  : partner
                    ? "Usulan waktu perlu dikonfirmasi tim Agency."
                    : ""}
              </p>
              <label className="check">
                <input type="checkbox" required /> Saya bersedia dihubungi
                terkait permintaan ini.
              </label>
              <Link className="accent" target="_blank" href="/privasi">
                Baca kebijakan privasi
              </Link>
            </>
          )}
          <p role="alert">{notice}</p>
          <div className="actions">
            {step === 1 && (
              <button type="button" onClick={() => move(0)}>
                Kembali
              </button>
            )}
            <button className="btn">
              {step ? "Tinjau ringkasan" : "Lanjut"}
            </button>
          </div>
        </form>
      ) : (
        <>
          <pre>{summary}</pre>
          <p>
            Tujuan email <b>{address}</b>. Tempel ringkasan ke draf lalu tekan
            Kirim di aplikasi email. Data belum dikirim.
          </p>
          <div className="actions">
            {[summary, address].map((v, i) => (
              <button
                key={i}
                className="btn alt"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(v);
                    set(i ? "Alamat disalin" : "Ringkasan disalin");
                  } catch {
                    set("Pilih dan salin teks di atas secara manual.");
                  }
                }}
              >
                {i ? "Salin alamat" : "Salin ringkasan"}
              </button>
            ))}
            <a
              className="btn"
              href={
                "mailto:" + address + "?subject=" + encodeURIComponent(title)
              }
            >
              Buka email ↗
            </a>
          </div>
          <p role="status">{notice}</p>
          <div className="actions">
            <button onClick={() => move(0)}>Edit</button>
            <button
              onClick={() => {
                save(brand ? { layanan: "Konsultasi" } : {});
                move(0);
              }}
            >
              Hapus isian
            </button>
          </div>
        </>
      )}
      {creator && (
        <button className="choice-link" type="button" onClick={switchProgram}>
          {live ? "Beralih ke afiliasi JSC" : "Beralih ke LIVE"}
        </button>
      )}
    </div>
  );
}
