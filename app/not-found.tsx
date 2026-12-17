import { Action } from "./ui";
export default function Missing() {
  return (
    <div className="wrap inner">
      <small>404</small>
      <h1>Halaman tidak ditemukan</h1>
      <Action href="/">Kembali ke beranda</Action>
    </div>
  );
}
