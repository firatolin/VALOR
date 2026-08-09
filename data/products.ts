export type Product = {
  slug: string;
  name: string;
  category: string;
  ageOrApplication: string;
  description: string;
  benefits: string[];
  specifications: string[];
  material: string;
  dimensions: string;
  colors: string;
  packaging: string;
  image: string;
};

export const products: Product[] = [
  {
    slug: "shape-sorter-toy",
    name: "Shape Sorter Toy",
    category: "Educational",
    ageOrApplication: "Age 3+",
    description: "A child-friendly shape recognition toy for early learning environments.",
    benefits: ["Shape recognition", "Fine motor skills", "Hand-eye coordination", "Problem solving"],
    specifications: ["Shapes: 15", "Safe edges: [Editable]", "Material grade: [Editable]"],
    material: "[Material Specification]",
    dimensions: "[Dimensions]",
    colors: "[Available Colors]",
    packaging: "[Packaging Details]",
    image: "/images/educational.svg",
  },
  {
    slug: "institutional-desktop-computer",
    name: "Institutional Desktop Computer",
    category: "ICT",
    ageOrApplication: "Office, Labs, and School Use",
    description: "Reliable desktop systems for institutional deployment.",
    benefits: ["Consistent performance", "Easy maintenance", "Bulk deployment friendly"],
    specifications: ["Processor: [Editable]", "RAM: [Editable]", "Storage: [Editable]"],
    material: "N/A",
    dimensions: "[Unit Dimensions]",
    colors: "Black / [Editable]",
    packaging: "Standard protective carton",
    image: "/images/ict.svg",
  },
  {
    slug: "a4-office-notebook-pack",
    name: "A4 Office Notebook Pack",
    category: "Stationery",
    ageOrApplication: "School and office use",
    description: "High-utility notebooks for educational and corporate environments.",
    benefits: ["Daily writing use", "Neat archiving", "Cost-effective procurement"],
    specifications: ["Pages: [Editable]", "Paper GSM: [Editable]", "Pack size: [Editable]"],
    material: "Paper",
    dimensions: "A4",
    colors: "[Editable]",
    packaging: "Shrink wrap and carton",
    image: "/images/stationery.svg",
  },
  {
    slug: "institutional-hygiene-kit",
    name: "Institutional Hygiene Kit",
    category: "Sanitary",
    ageOrApplication: "Institutional hygiene",
    description: "Comprehensive hygiene consumables for organizations and facilities.",
    benefits: ["Clean environments", "Reliable consumable restocking", "Easy distribution"],
    specifications: ["Kit items: [Editable]", "Volume: [Editable]", "Frequency: [Editable]"],
    material: "Mixed consumables",
    dimensions: "[Editable]",
    colors: "[Editable]",
    packaging: "Bulk cartons",
    image: "/images/sanitary.svg",
  },
  {
    slug: "custom-school-uniform",
    name: "Custom School Uniform",
    category: "Garments",
    ageOrApplication: "School uniform programs",
    description: "Customizable uniforms with size, color, and branding options.",
    benefits: ["Consistent identity", "Durable fabrics", "Flexible customization"],
    specifications: ["Fabric: [Editable]", "Sizes: [Editable]", "Branding: Print/Embroidery"],
    material: "[Fabric Option]",
    dimensions: "[Size Chart]",
    colors: "[Color Options]",
    packaging: "Per-piece or bulk",
    image: "/images/garment.svg",
  },
  {
    slug: "student-desk-chair-set",
    name: "Student Desk & Chair Set",
    category: "Furniture",
    ageOrApplication: "Classroom use",
    description: "Ergonomic classroom furniture designed for durability and easy maintenance.",
    benefits: ["Classroom comfort", "Long lifespan", "Institutional-grade build"],
    specifications: ["Frame: [Editable]", "Top material: [Editable]", "Height options: [Editable]"],
    material: "[Material Specification]",
    dimensions: "[Custom Dimensions]",
    colors: "[Available Colors]",
    packaging: "Flat pack / assembled",
    image: "/images/furniture.svg",
  },
  {
    slug: "custom-printed-product-box",
    name: "Custom Printed Product Box",
    category: "Packaging",
    ageOrApplication: "Retail and product packaging",
    description: "Business-ready packaging for startups, SMEs, and local brands.",
    benefits: ["Brand visibility", "Shelf appeal", "Product protection"],
    specifications: ["Board type: [Editable]", "Print finish: [Editable]", "MOQ: [Editable]"],
    material: "Paperboard / carton [Editable]",
    dimensions: "Custom",
    colors: "CMYK / spot color [Editable]",
    packaging: "Bundled and palletized",
    image: "/images/packaging.svg",
  },
];

export const showcaseFilters = ["All", "Educational", "Toys", "ICT", "Stationery", "Sanitary", "Garments", "Furniture", "Packaging"];
