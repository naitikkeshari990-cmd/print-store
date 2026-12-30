import type { Product } from "@/lib/products";
import { brand } from "@/lib/brand";
export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="rounded-lg border border-line bg-panel p-4 hover:border-cyan">
      <div className="layers mb-4 flex aspect-[4/3] items-end rounded p-3 text-sm text-mist">Photo coming soon</div>
      <h3 className="font-semibold">{p.name}</h3>
      <p className="text-sm text-mist">{p.spec}</p>
      <p className="mt-3 text-xl font-bold">₹{p.price}</p>
      <p className="text-xs text-mist">Prices are negotiable.</p>
      <a className="mt-3 inline-block text-cyan underline" href={`mailto:${brand.email}?subject=${encodeURIComponent("Price discussion: "+p.name)}`}>Discuss price</a>
    </article>
  );
}
