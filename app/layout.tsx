import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./style.css";
import "./jsc.css";
import { Header, Footer } from "./ui";
import { site } from "./data";

export const metadata: Metadata = {
  metadataBase: new URL(site || "http://localhost:3001"),
  applicationName: "JEF Group",
  authors: [{ name: "PT. Juara Entertainment Film" }],
  openGraph: {
    siteName: "JEF Group",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem("jef-theme");
    var theme = saved === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
  }
})();
`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#07070b" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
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
