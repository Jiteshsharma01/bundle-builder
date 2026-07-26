import { shippingIcon } from "../assets/svg";
import { steps } from "../data/products";
import { useSaveToast } from "../hooks/usePersistence";

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function fmt(n) {
  return n.toFixed(2);
}

function buildCategoryMap() {
  const labels = ["Cameras", "Plan", "Sensors", "Accessories"];
  const map = {};
  steps.forEach((step, i) => {
    step.products.forEach((p) => {
      map[p.id] = labels[i] ?? "Other";
    });
  });
  return map;
}

const CATEGORY_MAP = buildCategoryMap();
const CATEGORY_ORDER = ["Cameras", "Sensors", "Accessories", "Plan"];

// ─── MINI STEPPER ─────────────────────────────────────────────────────────────

function MiniStepper({ qty, onDecrement, onIncrement }) {
  return (
    <div className="flex items-center gap-0.5">
      <button
        onClick={onDecrement}
        disabled={qty <= 0}
        className="w-5 h-5 flex items-center justify-center rounded border border-gray-300 text-gray-500 text-xs font-bold bg-white disabled:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed hover:enabled:border-brand-purple hover:enabled:text-brand-purple transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-purple"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="w-5 text-center text-sm font-normal text-[#0B0D10] tabular-nums">
        {qty}
      </span>
      <button
        onClick={onIncrement}
        className="w-5 h-5 flex items-center justify-center rounded border border-gray-300 text-gray-500 text-xs font-bold bg-white disabled:bg-gray-100 hover:border-brand-purple hover:text-brand-purple transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-purple"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

// ─── LINE ITEM ────────────────────────────────────────────────────────────────

function LineItem({ item, store }) {
  const { setQty } = store;
  const {
    product,
    variant,
    variantId,
    qty,
    linePrice,
    lineComparePrice,
    billingPeriod,
    priceLabel,
  } = item;
  const displayName = variant
    ? `${product.name} (${variant.label})`
    : product.name;

  const imgSrc = variant?.image ?? product?.image;
  const imgAlt = variant?.label ?? product?.name;

  return (
    <div className="flex items-center gap-2 py-[6px]">
      <img
        src={imgSrc}
        alt={imgAlt}
        className="w-9 h-9 object-contain rounded shrink-0 bg-gray-50"
      />
      <p className="flex-1 text-[12px] lg:text-sm font-normal text-[#0B0D10] leading-snug min-w-0">
        {displayName}
      </p>

      {/* Plan has no stepper */}
      {!billingPeriod && (
        <MiniStepper
          qty={qty}
          onDecrement={() => setQty(product.id, variantId, qty - 1)}
          onIncrement={() => setQty(product.id, variantId, qty + 1)}
        />
      )}

      <div className="text-right shrink-0 min-w-[60px] flex flex-col md:flex-row lg:flex-col justify-end gap-1 md:gap-[10px] lg:gap-0">
        {priceLabel === "FREE" ? (
          <>
            {lineComparePrice && (
              <p className="text-xs md:text-sm text-[#6F7882] leading-none line-through">
                ${fmt(lineComparePrice)}
              </p>
            )}
            <p className="text-xs md:text-sm font-normal leading-none text-brand-purple">
              FREE
            </p>
          </>
        ) : lineComparePrice ? (
          <>
            <p className="text-xs md:text-sm text-[#6F7882] leading-none line-through">
              ${fmt(lineComparePrice)}
            </p>
            <p className="text-xs md:text-sm font-normal leading-none text-[#4E2FD2]">
              ${fmt(linePrice)}
              {billingPeriod ?? ""}
            </p>
          </>
        ) : (
          <p className="text-xs md:text-sm font-normal leading-none text-gray-900">
            ${fmt(linePrice)}
            {billingPeriod ?? ""}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── CATEGORY GROUP ───────────────────────────────────────────────────────────

function CategoryGroup({ label, items, store }) {
  if (items.length === 0) return null;
  return (
    <div className="mb-[10px] border-t border-[#CED6DE]">
      <p className="text-xs font-normal tracking-widest text-[#A8B2BD] uppercase mb-1 pt-[15px]">
        {label}
      </p>
      <div className="divide-y divide-gray-100">
        {items.map((item) => (
          <LineItem
            key={`${item.productId}-${item.variantId}`}
            item={item}
            store={store}
          />
        ))}
      </div>
    </div>
  );
}

// ─── SATISFACTION BADGE ───────────────────────────────────────────────────────

function SatisfactionBadge() {
  return (
    <div className="flex items-start md:items-center gap-3 md:gap-6">
      <div className="md:h-[131px] md:w-[131px] lg:h-[78px] lg:w-[78px]">
        <img
          src={"/images/Satisfaction_Badge.png"}
          alt={"Satisfaction_Badge"}
          className="w-[inherit] max-h-full max-w-full object-contain"
          loading="lazy"
        />
      </div>
      <div className="flex-1 hidden md:block lg:hidden">
        <p className="text-base font-medium text-[#1F1F1F]">
          30-day hassle-free returns
        </p>
        <p className="text-base text-gray-500 leading-snug mt-0.5">
          If you're not totally in love with the product, we will refund you
          100%.
        </p>
      </div>
    </div>
  );
}

// ─── SAVE TOAST ───────────────────────────────────────────────────────────────

function SaveToast({ visible }) {
  return (
    <div
      className={`
        fixed bottom-6 left-1/2 -translate-x-1/2 z-50
        bg-gray-900 text-white text-sm font-medium
        px-4 py-2.5 rounded-lg shadow-lg
        transition-all duration-300
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}
      `}
      role="status"
      aria-live="polite"
    >
      ✓ System saved — it'll be here when you return.
    </div>
  );
}

// ─── REVIEW PANEL ─────────────────────────────────────────────────────────────

export default function ReviewPanel({ store }) {
  const { reviewItems, totals, saveSystem } = store;
  const { saved, triggerSave } = useSaveToast();

  const grouped = {};
  for (const cat of CATEGORY_ORDER) grouped[cat] = [];
  for (const item of reviewItems) {
    const cat = CATEGORY_MAP[item.productId] ?? "Other";
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(item);
  }

  const hasItems = reviewItems.length > 0;

  function handleSave() {
    saveSystem();
    triggerSave();
  }

  function handleCheckout() {
    alert("Order placed!");
  }

  return (
    <>
      <div className="bg-[#EDF4FF] md:px-5 md:py-8 lg:px-2 lg:py-3 rounded-xl border border-gray-200 flex flex-col gap-1 md:gap-12 lg:gap-1 md:flex-row lg:flex-col overflow-hidden">
        <div className="basis-[52%]">
          {/* Header */}
          <div className="mx-4 pt-4 md:pt-1 pb-[10px]">
            <p className="block md:hidden lg:block text-xs font-normal tracking-widest text-[#484848] uppercase mb-5 md:mb-1">
              Review
            </p>
            <div className="px-1 lg:pt-3">
              <h2 className="text-[22px] font-normal text-[#1F1F1F] leading-snug">
                Your security system
              </h2>
              <p className="text-xs md:text-[14px] font-normal text-[#1F1F1FBF] mt-0.5 leading-snug">
                Review your personalized protection system designed to keep what
                matters most safe.
              </p>
            </div>
          </div>
          <div className="px-4">
            {hasItems ? (
              CATEGORY_ORDER.map((cat) => (
                <CategoryGroup
                  key={cat}
                  label={cat}
                  items={grouped[cat] ?? []}
                  store={store}
                />
              ))
            ) : (
              <p className="text-[12px] text-gray-400 py-4 text-center">
                Add products to build your system.
              </p>
            )}

            {/* Shipping row */}
            {hasItems && (
              <div className="flex items-center justify-between py-2 border-t border-gray-200 mt-1">
                <div className="flex items-center gap-2">
                  {shippingIcon}
                  <p className="text-[12px] font-semibold text-gray-800">
                    Fast Shipping
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#6F7882] line-through">$5.99</p>
                  <p className="text-xs font-normal text-[#4E2FD2]">FREE</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Totals + CTA */}
        {hasItems && (
          <div className="px-4 pb-4 pt-[10px] flex-1">
            <div className="flex flex-row md:flex-col lg:flex-row items-center justify-between">
              {/* Mobile satisfaction badge */}
              <div className="block p-0">
                <SatisfactionBadge />
              </div>
              {/* Financing & Total */}
              <div className="flex flex-col md:flex-row md:w-full lg:flex-col justify-end md:justify-between gap-2 py-1 items-end">
                <p className="text-xs bg-[#4E2FD2] text-white px-2 py-1 rounded-[3px]">
                  as low as $
                  {fmt(
                    Math.max(0.99, Math.ceil((totals.total / 12) * 100) / 100)
                  )}
                  /mo
                </p>
                <div className="flex gap-1 md:gap-2 items-end md:items-baseline">
                  {totals.savings > 0 && (
                    <span className="text-[18px] md:text-[22px] text-[#6F7882] line-through">
                      ${fmt(totals.compareTotal)}
                    </span>
                  )}
                  <span className="text-2xl md:text-[28px] font-medium text-[#4E2FD2]">
                    ${fmt(totals.total)}
                  </span>
                </div>
              </div>
            </div>

            {/* Savings callout */}
            {totals.savings > 0 && (
              <p className="text-center text-xs font-normal text-[#0AA288] mt-3 mb-1">
                Congrats! You're saving ${fmt(totals.savings)} on your security
                bundle!
              </p>
            )}

            {/* Checkout */}
            <button
              onClick={handleCheckout}
              className="w-full py-3 rounded-[4px] bg-[#4E2FD2] text-white font-bold text-[17px]"
            >
              Checkout
            </button>

            {/* Save link */}
            <button
              onClick={handleSave}
              className="w-full mt-2 text-center text-sm text-[#484848] underline italic"
            >
              Save my system for later
            </button>
          </div>
        )}
      </div>

      {/* Toast */}
      <SaveToast visible={saved} />
    </>
  );
}
