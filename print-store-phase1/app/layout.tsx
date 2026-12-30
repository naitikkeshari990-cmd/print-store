import "./globals.css";
import Link from "next/link";
import { brand } from "@/lib/brand";
export const metadata = { title: `${brand.name}: 3D prints and model files` };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en">
    <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@700&family=Figtree:wght@400;600&display=swap" /></head>
    <body><div className="mx-auto max-w-6xl px-4">
      <header className="flex flex-wrap justify-between gap-3 py-4">
        <Link href="/" className="text-xl font-bold">{brand.name}</Link>
        <nav className="flex flex-wrap gap-4 text-mist"><Link href="/products?type=physical">3D products</Link><Link href="/products?type=digital">Digital models</Link><Link href="/#faq">FAQs</Link><Link href="/#contact">Contact</Link></nav>
      </header>
      <main>{children}</main>
      <footer className="border-t border-line py-6 text-sm text-mist">© {brand.name}</footer>
    </div></body></html>);
}
