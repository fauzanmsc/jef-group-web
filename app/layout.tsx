import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./style.css";
import { Header, Footer } from "./ui";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <a href="#utama" className="skip">
          Lewati navigasi
        </a>
        <Header />
        <main id="utama">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
