import { pages, site } from "./data";
export default function sitemap() {
  return site ? Object.keys(pages).map((p) => ({ url: site + "/" + p })) : [];
}
