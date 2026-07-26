// ─── STEPPER ──────────────────────────────────────────────────────────────────

function Stepper({ qty, onDecrement, onIncrement }) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={onDecrement}
        disabled={qty <= 0}
        aria-label="Decrease quantity"
        className="
          w-7 h-7 flex items-center justify-center rounded
          border border-gray-300 text-gray-600 text-sm font-bold
          disabled:opacity-30 disabled:cursor-not-allowed disabled:bg-white
          hover:enabled:border-brand-purple hover:enabled:text-brand-purple
          transition-colors bg-[#F0F4F7]
          focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple
        "
      >
        −
      </button>

      <span className="w-6 text-center text-sm font-semibold text-gray-900 tabular-nums select-none">
        {qty}
      </span>

      <button
        onClick={onIncrement}
        aria-label="Increase quantity"
        className="
          w-7 h-7 flex items-center justify-center rounded
          border border-gray-300 text-gray-600 text-sm font-bold
          hover:border-brand-purple hover:text-brand-purple
          transition-colors bg-[#F0F4F7]
          focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple
        "
      >
        +
      </button>
    </div>
  );
}

// ─── VARIANT CHIPS ────────────────────────────────────────────────────────────

function VariantChips({ variants, activeVariantId, onSelect }) {
  if (!variants || variants.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {variants.map((v) => {
        const isActive = v.id === activeVariantId;
        return (
          <button
            key={v.id}
            onClick={() => onSelect(v.id)}
            aria-pressed={isActive}
            aria-label={`Select ${v.label}`}
            className={`
              flex items-center gap-1 px-1.5 py-0.5 rounded border text-[11px] font-medium
              transition-colors min-h-[24px]
              focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple
              ${
                isActive
                  ? "border-brand-purple bg-brand-purpleLight text-brand-purple"
                  : "border-gray-300 bg-white text-gray-600 hover:border-gray-400"
              }
            `}
          >
            <img
              src={v.image}
              alt={v.label}
              height={25}
              width={25}
              className="max-h-full max-w-full object-contain"
              loading="lazy"
            />
            {v.label}
          </button>
        );
      })}
    </div>
  );
}

// ─── PRICE ────────────────────────────────────────────────────────────────────

function Price({ comparePrice, price, priceLabel, billingPeriod }) {
  const formatPrice = (amount) => {
    return `$${amount.toFixed(2)}`;
  };
  if (priceLabel === "FREE" && comparePrice) {
    return (
      <div className="text-right">
        <p className="text-base leading-none text-[#D8392B] line-through">
          {formatPrice(comparePrice)}
        </p>
        <p className="text-base font-bold text-brand-purple">FREE</p>
      </div>
    );
  }
  if (!comparePrice) {
    return (
      <p className="text-base font-normal text-[#575757]">
        {formatPrice(price)}
        {billingPeriod ?? ""}
      </p>
    );
  }
  return (
    <div className="text-right">
      <p className="text-base leading-none text-[#D8392B] line-through">
        {formatPrice(comparePrice)}
      </p>
      <p className="text-base font-normal text-[#575757]">
        {formatPrice(price)}
        {billingPeriod ?? ""}
      </p>
    </div>
  );
}

// ─── CARD ─────────────────────────────────────────────────────────────────────

export default function ProductCard({ product, store }) {
  const {
    activeVariants,
    selectVariant,
    getActiveQty,
    incrementActive,
    decrementActive,
    isProductSelected,
  } = store;
  const activeVariantId = activeVariants[product.id] ?? "__default";
  const qty = getActiveQty(product.id);
  const selected = isProductSelected(product.id);

  return (
    <div
      className={`relative flex flex-row md:flex-col lg:flex-row h-full rounded-lg border p-3 bg-white gap-[18px]
    transition-colors duration-150 justify-between text-left
    ${
      selected
        ? "border-2 border-solid border-[#4E2FD2]"
        : "border-gray-200 hover:border-gray-300"
    }
  `}
    >
      <div className="basis-1/3">
        {/* Badge - Updated to match image style */}
        {product.badge && (
          <span className="absolute top-2 left-2 z-10 bg-[#4E2FD2] text-white text-xs font-normal px-2 py-0.5 rounded-full">
            {product.badge}
          </span>
        )}

        {/* Image - Updated height */}
        <div className="flex justify-center items-center h-28 w-full md:h-36 md:w-36 md:m-auto lg:h-[80px] mb-2 mt-1 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-full max-w-full object-contain"
            loading="lazy"
          />
        </div>
      </div>

      <div className="flex-1">
        {/* Name - Made slightly larger */}
        <p className="text-base font-normal text-gray-900 leading-snug">
          {product.name}
        </p>

        {/* Description */}
        {product.description && (
          <p className="text-[12px] text-gray-500 mt-0.5 leading-snug">
            {product.description}
          </p>
        )}

        {/* Learn More - Updated color */}
        {product.learnMoreUrl && (
          <a
            href={product.learnMoreUrl}
            onClick={(e) => e.preventDefault()}
            className="text-[12px] text-[#4E2FD2] font-medium hover:underline mt-0.5 w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4E2FD2] rounded"
          >
            Learn More
          </a>
        )}

        {/* Variant chips - Updated to match image style */}
        <VariantChips
          variants={product.variants}
          activeVariantId={activeVariantId}
          onSelect={(id) => selectVariant(product.id, id)}
        />

        {/* Stepper + price - Added border-top and adjusted spacing */}
        <div className="flex items-center justify-between mt-auto pt-3 gap-2 flex-wrap border-t border-gray-100">
          <Stepper
            qty={qty}
            onDecrement={() => decrementActive(product.id)}
            onIncrement={() => incrementActive(product.id)}
          />
          <Price
            comparePrice={product.comparePrice}
            price={product.price}
            priceLabel={product.priceLabel}
            billingPeriod={product.billingPeriod}
          />
        </div>
      </div>
    </div>
  );
}
