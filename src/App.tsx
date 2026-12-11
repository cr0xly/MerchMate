import { useEffect, useState } from "react";

const productGroups = [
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
        id: "coke-710",
        name: "Coca-Cola",
        pickingUnit: "case of four 6-packs",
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

type SavedPickList = {
  quantities: Record<string, number>;
  checkedProductIds: string[];
};

const storageKey = "merchmate-pick-list";

function loadPickList(): SavedPickList {
  try {
    const savedList = localStorage.getItem(storageKey);

    if (savedList) {
      const parsedList = JSON.parse(savedList);

      if (
        parsedList?.quantities &&
        Array.isArray(parsedList.checkedProductIds)
      ) {
        return parsedList;
      }
    }
  } catch {
    // Start with an empty list if the saved list can't be read.
  }

  return { quantities: {}, checkedProductIds: [] };
}

export default function App() {
  const [searchText, setSearchText] = useState("");
  const [openPackageGroups, setOpenPackageGroups] = useState<string[]>([]);
  const [activeView, setActiveView] = useState<"shelf" | "pick">("shelf");
  const [pickList, setPickList] = useState(loadPickList);
  const { quantities, checkedProductIds } = pickList;

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(pickList));
    } catch {
      // The list still works while the page is open.
    }
  }, [pickList]);

  function handleQuantityChange(productId: string, amount: number) {
    setPickList((previousList) => {
      const currentQuantity = previousList.quantities[productId] ?? 0;
      const nextQuantity = Math.max(0, currentQuantity + amount);

      return {
        quantities: {
          ...previousList.quantities,
          [productId]: nextQuantity,
        },
        checkedProductIds: previousList.checkedProductIds.filter(
          (checkedId) => checkedId !== productId,
        ),
      };
    });
  }

  function handleProductCheck(productId: string, isChecked: boolean) {
    setPickList((previousList) => ({
      ...previousList,
      checkedProductIds: isChecked
        ? [...previousList.checkedProductIds, productId]
        : previousList.checkedProductIds.filter(
            (checkedId) => checkedId !== productId,
          ),
    }));
  }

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
      products: productGroup.products.filter((product) =>
        product.name.toLowerCase().includes(searchTerm),
      ),
    }))
    .filter((productGroup) => productGroup.products.length > 0);

  const productsToPick = productGroups
    .flatMap((group) => group.products)
    .filter((product) => quantities[product.id] > 0);

  return (
    <main>
      <header>
        <p className="app-name">MerchMate</p>
        <h1>{activeView === "shelf" ? "Shelf check" : "Pick list"}</h1>
      </header>

      <nav className="view-buttons" aria-label="MerchMate screens">
        <button
          type="button"
          aria-pressed={activeView === "shelf"}
          onClick={() => setActiveView("shelf")}
        >
          Shelf check
        </button>
        <button
          type="button"
          aria-pressed={activeView === "pick"}
          onClick={() => setActiveView("pick")}
        >
          Pick list ({productsToPick.length})
        </button>
      </nav>

      {activeView === "shelf" ? (
        <>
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
              <section
                className="package-group"
                key={productGroup.packageFormat}
              >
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
                    {productGroup.products.map((product) => {
                      const quantity = quantities[product.id] ?? 0;

                      return (
                        <li className="product-row" key={product.id}>
                          <div>
                            <strong>{product.name}</strong>
                            <small>Pick by {product.pickingUnit}</small>
                          </div>

                          <div className="quantity-controls">
                            <button
                              type="button"
                              aria-label={`Decrease ${product.name}, ${productGroup.packageFormat}`}
                              disabled={quantity === 0}
                              onClick={() =>
                                handleQuantityChange(product.id, -1)
                              }
                            >
                              −
                            </button>
                            <span>{quantity}</span>
                            <button
                              type="button"
                              aria-label={`Increase ${product.name}, ${productGroup.packageFormat}`}
                              onClick={() =>
                                handleQuantityChange(product.id, 1)
                              }
                            >
                              +
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            );
          })}
        </>
      ) : (
        <section aria-label="Products to pick">
          {productsToPick.length === 0 ? (
            <p>Add a quantity on Shelf check to start your pick list.</p>
          ) : (
            <ul className="pick-list">
              {productsToPick.map((product) => (
                <li key={product.id}>
                  <label className="pick-row">
                    <input
                      type="checkbox"
                      checked={checkedProductIds.includes(product.id)}
                      onChange={(event) =>
                        handleProductCheck(product.id, event.target.checked)
                      }
                    />
                    <span>
                      <strong>{product.name}</strong>
                      <small>
                        {quantities[product.id]} × {product.pickingUnit}
                      </small>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}
