import Link from "next/link";
export default function NotFound() {
  return <section className="container not-found"><span className="eyebrow">404 / NOT FOUND</span><h1 className="page-title">This page took a wrong turn.</h1><p className="page-intro" style={{ marginInline: "auto" }}>The page may have moved or the link may be incorrect.</p><Link className="button button-primary" href="/">Return home</Link></section>;
}
