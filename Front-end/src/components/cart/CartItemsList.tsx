import { Link } from "react-router-dom";
import type { CartItem, CartItemOption } from "../../types/product";
import { useCurrency } from "../../context/CurrencyContext";

interface CartItemsListProps {
  items: CartItem[];
  onQuantityChange: (id: number, delta: number) => void;
  onRemoveItem: (id: number) => void;
  onToggleItemOption?: (cartItemId: number, option: CartItemOption) => void;
}

export default function CartItemsList({
  items,
  onQuantityChange,
  onRemoveItem,
  onToggleItemOption,
}: CartItemsListProps) {
  return (
    <div className="w-full">
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 text-left">
        Card{" "}
        <span className="text-gray-400 font-normal text-base">
          {items.length}
        </span>
      </h1>

      {items.length === 0 ? (
        <div className="py-12 text-center text-sm text-gray-500 border border-dashed border-gray-200 rounded-md">
          Your cart is empty.
        </div>
      ) : (
        <div className="w-full flex flex-col divide-y divide-gray-100">
          {items.map((item) => {
            const thumbnail =
              item.variant?.images?.[0] || item.product.image || "";
            const atMaxStock = item.variant
              ? item.quantity >= item.variant.stock
              : false;

            // Option costs scaled PROPORTIONALLY by quantity ($9 * quantity)
            const unitOptionsCost = item.options.reduce(
              (sum, opt) => sum + opt.price,
              0,
            );
            const lineTotal =
              (item.product.price + unitOptionsCost) * item.quantity;

            const hasInsurance = item.options.some(
              (o) => o.type === "insurance",
            );
            const { formatPrice } = useCurrency();
            return (
              <div
                key={item.id}
                className="
                  py-4 w-full
                  /* Mobile: Stacked Card */
                  flex flex-col gap-3
                  /* Tablet & Desktop: Strict 5-Column Grid for Vertical Alignment */
                  sm:grid sm:grid-cols-[1fr_80px_110px_90px_36px] sm:items-center sm:gap-2 lg:gap-3
                "
              >
                {/* Column 1: Image, Details & Attached Options */}
                <div className="flex items-start gap-3 min-w-0 pr-1">
                  <Link
                    to={`/product/${item.product.id}`}
                    state={{ product: item.product }}
                    className="shrink-0"
                  >
                    <img
                      src={thumbnail}
                      alt={item.product.name}
                      className="w-14 h-16 sm:w-16 sm:h-16 rounded object-contain bg-gray-50 p-1 border border-gray-100 hover:opacity-85 transition"
                    />
                  </Link>

                  <div className="min-w-0 flex-1 text-left">
                    <Link
                      to={`/product/${item.product.id}`}
                      state={{ product: item.product }}
                      className="block text-xs sm:text-sm font-semibold text-gray-900 truncate hover:underline"
                    >
                      {item.product.name}
                    </Link>

                    {/* Variant Color & Size */}
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-gray-500">
                      {item.variant?.color && (
                        <span className="flex items-center gap-1">
                          <span>Color:</span>
                          <span
                            title={item.variant.color.name}
                            style={{ backgroundColor: item.variant.color.hex }}
                            className="w-2.5 h-2.5 rounded-full inline-block border border-gray-200"
                          />
                        </span>
                      )}
                      {item.variant?.size && (
                        <>
                          <span className="text-gray-300">|</span>
                          <span>Size: {item.variant.size}</span>
                        </>
                      )}
                    </div>

                    {/* Proportional Options List */}
                    <div className="flex flex-wrap items-center gap-1 mt-1.5">
                      {item.options.map((opt) => (
                        <span
                          key={opt.id}
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-50 text-primary text-[10px] font-medium"
                        >
                          <span>
                            {opt.label}: +
                            {formatPrice(opt.price * item.quantity)}
                            <span className="text-[9px] text-blue-400">
                              ({formatPrice(opt.price)}/ea)
                            </span>
                          </span>
                          {onToggleItemOption && (
                            <button
                              type="button"
                              onClick={() => onToggleItemOption(item.id, opt)}
                              aria-label={`Remove ${opt.label}`}
                              className="hover:text-red-600 font-bold ml-0.5"
                            >
                              ✕
                            </button>
                          )}
                        </span>
                      ))}

                      {/* Add insurance button if not yet attached */}
                      {!hasInsurance && onToggleItemOption && (
                        <button
                          type="button"
                          onClick={() =>
                            onToggleItemOption(item.id, {
                              id: `opt-insurance-${item.id}`,
                              type: "insurance",
                              label: "Insurance",
                              price: 9,
                            })
                          }
                          className="text-[10px] text-gray-400 hover:text-primary underline transition"
                        >
                          + Insurance ({formatPrice(9, 0)}/ea)
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Column 2: Unit Price */}
                <div className="hidden sm:block text-center text-xs font-medium text-gray-600 whitespace-nowrap">
                  {formatPrice(item.product.price)}
                </div>

                {/* Column 3: Quantity Counter (Strict 101px x 40px) */}
                <div className="flex items-center justify-between sm:justify-center">
                  <span className="text-xs text-gray-500 sm:hidden">
                    Quantity:
                  </span>
                  <div className="flex items-center justify-between w-[101px] h-[40px] rounded border border-gray-200 px-2 shrink-0 bg-white">
                    <button
                      type="button"
                      disabled={item.quantity <= 1}
                      onClick={() => onQuantityChange(item.id, -1)}
                      className="text-gray-400 hover:text-black disabled:opacity-30 px-1.5 text-base leading-none"
                    >
                      −
                    </button>
                    <span className="text-xs font-semibold text-gray-800">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      disabled={atMaxStock}
                      onClick={() => onQuantityChange(item.id, 1)}
                      className="text-gray-400 hover:text-black disabled:opacity-30 px-1.5 text-base leading-none"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Column 4: Line Total */}
                <div className="flex items-center justify-between sm:justify-center text-xs sm:text-sm font-bold text-gray-900 whitespace-nowrap">
                  <span className="text-xs text-gray-500 font-normal sm:hidden">
                    Total:
                  </span>
                  <span>{formatPrice(lineTotal)}</span>
                </div>

                {/* Column 5: Delete Trash Icon */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="Remove item"
                    className="text-gray-400 hover:text-red-500 p-1.5 transition-colors"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
