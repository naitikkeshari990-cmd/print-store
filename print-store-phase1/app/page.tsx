import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, products, Product } from "@/lib/products";
import { brand } from "@/lib/brand";
const Grid = ({ title, items }: { title: string; items: Product[] }) => (<section><h2>{title}</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(p => <ProductCard key={p.id} p={p} />)}</div></section>);
export default function Home() {
  return (<>
    <section className="grid items-center gap-8 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold md:text-6xl">Turning Digital Designs Into Real Products.</h1>
        <p className="mt-4 text-mist">Choose a finished print, or a model file to make yourself.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Link className="btn" href="/products?type=physical">Explore 3D products</Link><Link className="btn !bg-violet" href="/products?type=digital">Explore digital models</Link></div>
      </div>
      <div className="build mx-auto flex flex-col items-center gap-1" aria-hidden>{[40,64,88,104,96,72,56,52,64,88,112,128,120,104].map((w,i) => <div key={i} className="h-3 rounded-full bg-gradient-to-r from-blue via-cyan to-violet" style={{ width: w*1.5 }} />)}</div>
    </section>
    <Grid title="Featured products" items={products.slice(0,3)} />
    <section><h2>Popular categories</h2><div className="flex flex-wrap gap-2">{categories.map(c => <Link key={c} className="rounded border border-line px-3 py-2" href={`/products?category=${encodeURIComponent(c)}`}>{c}</Link>)}</div></section>
    <Grid title="Best sellers" items={[...products].sort((a,b) => b.sold-a.sold).slice(0,3)} />
    <Grid title="New arrivals" items={[...products].sort((a,b) => b.added.localeCompare(a.added)).slice(0,3)} />
    <section><h2>Why choose us</h2><p className="text-mist">Original designs, printed parts and model files in one shop, and direct discussion for custom or bulk orders.</p></section>
    <section><h2>How it works</h2><ol className="grid list-inside list-decimal gap-3 md:grid-cols-4">{["Choose a print or model","Email us to confirm details and price","We arrange payment with you","We ship your print or send your file"].map(s => <li key={s}>{s}</li>)}</ol></section>
    <section><h2>Customer reviews</h2><p className="text-mist">No reviews yet.</p></section>
    <section id="faq"><h2>FAQs</h2>{[["Can I buy online now?","Online checkout is not open yet. Email us to order."],["Are prices negotiable?","Yes. Use Discuss price on any product."],["Can you print my own design?","Email us your file and requirements."]].map(([q,a]) => <details key={q} className="border-b border-line py-3"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-mist">{a}</p></details>)}</section>
    <section id="contact"><h2>Contact</h2><a className="text-cyan underline" href={`mailto:${brand.email}`}>{brand.email}</a> {brand.phone}</section>
  </>);
}
