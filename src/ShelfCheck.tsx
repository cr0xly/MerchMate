import type { ProductGroup } from "./catalog";
import ProductPhoto from "./ProductPhoto";

type ShelfCheckProps = {
  searchText: string;
  matchingProductGroups: ProductGroup[];
  openPackageGroups: string[];
  quantities: Record<string, number>;
  handleSearchChange: (newSearchText: string) => void;
  handlePackageGroupClick: (packageFormat: string) => void;
  handleQuantityChange: (productId: string, amount: number) => void;
};

export default function ShelfCheck({
  searchText,
  matchingProductGroups,
  openPackageGroups,
  quantities,
  handleSearchChange,
  handlePackageGroupClick,
  handleQuantityChange,
}: ShelfCheckProps) {
  return (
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
                {productGroup.products.map((product) => {
                  const quantity = quantities[product.id] ?? 0;

                  return (
                    <li className="product-row" key={product.id}>
                      <div className="product-info">
                        <ProductPhoto photoFileName={product.photoFileName} />
                        <div>
                          <strong>{product.name}</strong>
                          <small>Pick by {product.pickingUnit}</small>
                        </div>
                      </div>

                      <div className="quantity-controls">
                        <button
                          type="button"
                          aria-label={`Decrease ${product.name}, ${productGroup.packageFormat}`}
                          disabled={quantity === 0}
                          onClick={() => handleQuantityChange(product.id, -1)}
                        >
                          −
                        </button>
                        <span>{quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${product.name}, ${productGroup.packageFormat}`}
                          onClick={() => handleQuantityChange(product.id, 1)}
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
  );
}
