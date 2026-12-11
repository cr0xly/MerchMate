export type Product = {
  id: string;
  name: string;
  pickingUnit: string;
  photoFileName?: string;
};

export type ProductGroup = {
  packageFormat: string;
  products: Product[];
};

export const productGroups: ProductGroup[] = [
  {
    packageFormat: "12 × 355 mL cans",
    products: [
      { id: "coke-12-pack", name: "Coca-Cola", pickingUnit: "12-pack" },
      {
        id: "coke-zero-12-pack",
        name: "Coca-Cola Zero Sugar",
        pickingUnit: "12-pack",
      },
      { id: "sprite-12-pack", name: "Sprite", pickingUnit: "12-pack" },
    ],
  },
  {
    packageFormat: "6 × 710 mL bottles",
    products: [
      {
        id: "diet-coke-710",
        name: "Coca-Cola Diet",
        pickingUnit: "case of four 6-packs",
        photoFileName: "710-diet-coke.png",
      },
      {
        id: "ginger-ale-710",
        name: "Canada Dry Ginger Ale",
        pickingUnit: "case of four 6-packs",
      },
    ],
  },
  {
    packageFormat: "2 L bottles",
    products: [
      { id: "coke-2l", name: "Coca-Cola", pickingUnit: "bottle" },
      { id: "fanta-orange-2l", name: "Fanta Orange", pickingUnit: "bottle" },
    ],
  },
];
