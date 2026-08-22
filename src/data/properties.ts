export interface Property {
  id: string;
  slug: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  area: string;
  image: string;
  tag?: string;
}

export const properties: Property[] = [
  {
    id: "p1",
    slug: "villa-la-fontana",
    title: "Villa La Fontana",
    location: "Sierra Blanca, Marbella",
    price: "€5,950,000",
    beds: 6,
    baths: 7,
    area: "820 m²",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    tag: "New Listing",
  },
  {
    id: "p2",
    slug: "villa-kavana",
    title: "Villa Kavana",
    location: "Zagaleta, Benahavís",
    price: "€8,450,000",
    beds: 7,
    baths: 8,
    area: "1,150 m²",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    tag: "Exclusive",
  },
  {
    id: "p3",
    slug: "the-hillside-residence",
    title: "The Hillside Residence",
    location: "Nueva Andalucía, Marbella",
    price: "€4,200,000",
    beds: 5,
    baths: 6,
    area: "690 m²",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p4",
    slug: "salduna-residences",
    title: "Salduna Residences",
    location: "Puerto Banús, Marbella",
    price: "€3,650,000",
    beds: 4,
    baths: 5,
    area: "410 m²",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    tag: "Sea View",
  },
  {
    id: "p5",
    slug: "cascada-de-camojan-villa",
    title: "Cascada de Camoján Villa",
    location: "Golden Mile, Marbella",
    price: "€11,900,000",
    beds: 8,
    baths: 9,
    area: "1,480 m²",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    tag: "Ultra Prime",
  },
  {
    id: "p6",
    slug: "finca-del-mar",
    title: "Finca del Mar",
    location: "Marbella East",
    price: "€2,980,000",
    beds: 5,
    baths: 5,
    area: "540 m²",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
];
