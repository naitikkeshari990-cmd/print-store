export type Product = { id: string; name: string; type: "physical"|"digital"; category: string; price: number; spec: string; material?: string; colours?: string[]; added: string; sold: number };
// Sample data: replace before launch.
const p = (id:string,name:string,type:Product["type"],category:string,price:number,added:string,sold:number,material?:string,colours?:string[],formats="STL, 3MF"):Product =>
  ({id,name,type,category,price,added,sold,material,colours,spec: type==="digital" ? `Digital file: ${formats}` : `Printed in ${material}: ${colours?.join(", ")}`});
export const products = [
  p("vase","Wave vase","physical","Decorative Items",649,"2026-12-20",40,"PLA",["White","Blue"]),
  p("dock","Cable dock","physical","Desk Accessories",299,"2026-12-02",75,"PETG",["Black"]),
  p("stand","Folding phone stand","physical","Phone Accessories",249,"2026-11-15",90,"PLA",["Black","Violet"]),
  p("grid","Modular drawer grid","physical","Organizers",499,"2026-12-28",22,"PETG",["White","Black"]),
  p("gear","Planetary gear model","digital","Mechanical Parts",199,"2026-12-26",31),
  p("planter","Faceted planter model","digital","Home Accessories",99,"2026-12-10",58),
];
export const categories = ["Decorative Items","Home Accessories","Desk Accessories","Phone Accessories","Organizers","Custom Components","Mechanical Parts","Hobby and DIY Parts","Personalized Products"];
