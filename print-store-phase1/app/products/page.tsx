import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";
export default async function Catalogue({ searchParams }: { searchParams: Promise<Record<string,string|undefined>> }) {
  const f = await searchParams;
  const list = products.filter(p => (!f.q || p.name.toLowerCase().includes(f.q.toLowerCase())) && (!f.type || p.type===f.type) && (!f.category || p.category===f.category) && (!f.material || p.material===f.material) && (!f.colour || p.colours?.includes(f.colour)) && (!f.max || p.price<=Number(f.max)))
    .sort((a,b) => f.sort==="popular" ? b.sold-a.sold : f.sort==="low" ? a.price-b.price : f.sort==="high" ? b.price-a.price : b.added.localeCompare(a.added));
  const box = "mt-1 block w-full rounded border border-line bg-panel p-2 text-white";
  const select = (name:string,label:string,opts:string[][]) => <label className="text-sm text-mist">{label}<select name={name} defaultValue={f[name] ?? ""} className={box}>{opts.map(([v,t]) => <option key={v} value={v}>{t}</option>)}</select></label>;
  const all = (v:string[]) => [["","All"], ...v.map(x => [x,x])];
  return (<section>
    <h1 className="mb-5 text-3xl font-bold">Products</h1>
    <form key={JSON.stringify(f)} className="mb-6 grid grid-cols-2 items-end gap-3 md:grid-cols-4">
      <label className="text-sm text-mist">Search<input name="q" defaultValue={f.q} className={box} /></label>
      {select("type","Type",[["","All"],["physical","Printed product"],["digital","Digital model"]])}
      {select("category","Category",all(categories))}
      {select("material","Material",all(["PLA","PETG"]))}
      {select("colour","Colour",all(["White","Black","Blue","Violet"]))}
      <label className="text-sm text-mist">Maximum price (₹)<input name="max" type="number" min="0" defaultValue={f.max} className={box} /></label>
      {select("sort","Sort by",[["","Latest"],["popular","Popularity"],["low","Price: low to high"],["high","Price: high to low"]])}
      <button className="btn">Apply filters</button>
    </form>
    {list.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(p => <ProductCard key={p.id} p={p} />)}</div> : <p>No products match. <a href="/products" className="text-cyan underline">Clear filters</a></p>}
  </section>);
}
