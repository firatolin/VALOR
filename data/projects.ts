export const projects = [
  "Educational Supply",
  "ICT Supply",
  "Furniture",
  "Garments",
  "Stationery",
  "Packaging",
  "Institutional Supply",
].map((category, index) => ({
  name: `[Project Name ${index + 1}]`,
  client: "[Client / Organization]",
  year: "[Year]",
  category,
  productsSupplied: "[Products Supplied]",
  description: "[Short Project Description]",
  image: "/images/project.svg",
}));
