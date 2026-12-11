import type { Product } from "./catalog";
import ProductPhoto from "./ProductPhoto";

type PickListProps = {
  productsToPick: Product[];
  quantities: Record<string, number>;
  checkedProductIds: string[];
  handleProductCheck: (productId: string, isChecked: boolean) => void;
  handleClearPickList: () => void;
};

export default function PickList({
  productsToPick,
  quantities,
  checkedProductIds,
  handleProductCheck,
  handleClearPickList,
}: PickListProps) {
  return (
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
                <ProductPhoto photoFileName={product.photoFileName} />
                <span>
                  <strong>{product.name}</strong>
                  <small>
                    {quantities[product.id]} x {product.pickingUnit}
                  </small>
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {productsToPick.length > 0 && (
        <button
          className="clear-list-button"
          type="button"
          onClick={handleClearPickList}
        >
          Clear list
        </button>
      )}
    </section>
  );
}
