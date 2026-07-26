import StepHeader from "./StepHeader";
import ProductCard from "./ProductCard";
import { steps } from "../data/products";
import {
  accessoriesIcon,
  camerasIcon,
  plansIcon,
  sensorsIcon,
} from "../assets/svg";

const icons = {
  cameras: camerasIcon,
  plans: plansIcon,
  sensors: sensorsIcon,
  accessories: accessoriesIcon,
};

export default function Builder({ store }) {
  const { openStep, toggleStep, goNextStep } = store;

  return (
    <div className="flex flex-col overflow-hidden bg-white">
      {steps.map((step) => {
        const isOpen = openStep === step.id;
        const selectedCount = store.selectedCountForStep(step.id);
        const stepNumber = step.id;
        const totalSteps = steps.length;

        return (
          <div key={step.id} className={`${isOpen && 'bg-[#EDF4FF] lg:rounded-xl'}`}>
            {/* Step eyebrow */}
            <p className="text-[10px] md:text-xs font-normal text-[#484848] uppercase px-4 pt-3 pb-2 leading-none">
              STEP {stepNumber} OF {totalSteps}
            </p>
            <StepHeader
              icon={icons[step.stepKey]}
              label={step.label}
              isOpen={isOpen}
              selectedCount={selectedCount}
              onToggle={() => toggleStep(step.id)}
            />

            {isOpen && (
              <div className="px-3 pb-4 pt-1 text-center">
                <div
                  className="grid grid-flow-row grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-2"
                >
                  {step.products.map((product) => (
                    <div
                      key={product.id}
                      className="col-auto"
                    >
                      <ProductCard product={product} store={store} />
                    </div>
                  ))}
                </div>

                {step.nextLabel && (
                  <button
                    onClick={() => goNextStep(step.id)}
                    className="
                      mt-4 w-fit px-6 py-2 rounded-[7px]
                      border border-brand-purple
                      text-brand-purple font-normal text-lg
                      hover:bg-brand-purpleLight
                      transition-colors
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-1
                    "
                  >
                    Next: {step.nextLabel}
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
