import { useState } from "react";

const productGroups = [
  {
    packageFormat: "12 × 355 mL cans",
    productNames: ["Coca-Cola", "Coca-Cola Zero Sugar", "Sprite"],
  },
  {
    packageFormat: "6 × 710 mL bottles",
    productNames: ["Coca-Cola", "Canada Dry Ginger Ale"],
  },
  {
    packageFormat: "2 L bottles",
    productNames: ["Coca-Cola", "Fanta Orange"],
  },
];

export default function App() {
  const [searchText, setSearchText] = useState("");
  const [openPackageGroups, setOpenPackageGroups] = useState<string[]>([]);

  function handleSearchChange(newSearchText: string) {
    setSearchText(newSearchText);

    if (newSearchText.trim() === "") {
      setOpenPackageGroups([]);
    } else {
      setOpenPackageGroups(productGroups.map((group) => group.packageFormat));
    }
  }

  function handlePackageGroupClick(packageFormat: string) {
    if (openPackageGroups.includes(packageFormat)) {
      setOpenPackageGroups(
        openPackageGroups.filter((openGroup) => openGroup !== packageFormat),
      );
    } else {
      setOpenPackageGroups([...openPackageGroups, packageFormat]);
    }
  }

  const searchTerm = searchText.trim().toLowerCase();

  const matchingProductGroups = productGroups
    .map((productGroup) => ({
      packageFormat: productGroup.packageFormat,
      productNames: productGroup.productNames.filter((productName) =>
        productName.toLowerCase().includes(searchTerm),
      ),
    }))
    .filter((productGroup) => productGroup.productNames.length > 0);

  return (
    <main>
      <header>
        <p className="app-name">MerchMate</p>
        <h1>Shelf check</h1>
      </header>

      <label htmlFor="product-search">Search products</label>
      <input
        id="product-search"
        type="search"
        value={searchText}
        onChange={(event) => handleSearchChange(event.target.value)}
        placeholder="Try Sprite"
      />

      {matchingProductGroups.length === 0 && <p>No products found.</p>}

      {matchingProductGroups.map((productGroup) => {
        const isGroupOpen = openPackageGroups.includes(
          productGroup.packageFormat,
        );

        return (
          <section className="package-group" key={productGroup.packageFormat}>
            <h2>
              <button
                type="button"
                aria-expanded={isGroupOpen}
                onClick={() =>
                  handlePackageGroupClick(productGroup.packageFormat)
                }
              >
                {productGroup.packageFormat}
                <span aria-hidden="true">{isGroupOpen ? "−" : "+"}</span>
              </button>
            </h2>

            {isGroupOpen && (
              <ul>
                {productGroup.productNames.map((productName) => (
                  <li key={productName}>{productName}</li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </main>
  );
}
