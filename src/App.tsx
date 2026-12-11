import { useEffect, useState } from "react";
import { productGroups } from "./catalog";
import PickList from "./PickList";
import ShelfCheck from "./ShelfCheck";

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

  function handleClearPickList() {
    const shouldClearList = window.confirm(
      "Clear all quantities and checkmarks for this visit?",
    );

    if (shouldClearList) {
      setPickList({ quantities: {}, checkedProductIds: [] });
    }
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
        <ShelfCheck
          searchText={searchText}
          matchingProductGroups={matchingProductGroups}
          openPackageGroups={openPackageGroups}
          quantities={quantities}
          handleSearchChange={handleSearchChange}
          handlePackageGroupClick={handlePackageGroupClick}
          handleQuantityChange={handleQuantityChange}
        />
      ) : (
        <PickList
          productsToPick={productsToPick}
          quantities={quantities}
          checkedProductIds={checkedProductIds}
          handleProductCheck={handleProductCheck}
          handleClearPickList={handleClearPickList}
        />
      )}
    </main>
  );
}
