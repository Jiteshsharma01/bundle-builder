import { ChevronDownIcon, ChevronUpIcon } from "../assets/svg";

export default function StepHeader({
  icon,
  label,
  isOpen,
  selectedCount,
  onToggle,
}) {
  return (
    <button
      onClick={onToggle}
      className={`border-t border-[#1F1F1F] px-4 py-3 w-full flex items-center gap-2 text-left ${!isOpen && 'border-b'}`}
      aria-expanded={isOpen}
    >
      {/* Icon */}
      {/* <span className="text-gray-500 shrink-0 size-5">{icon}</span> */}
      <samp className="text-gray-500 h-5 w-5">{icon}</samp>

      {/* Title */}
      <span className="font-medium text-[#0B0D10] text-[18px] md:text-[22px] leading-snug ml-2">
        {label}
      </span>

      {/* Right: N selected + chevron */}
      <span className="flex items-center gap-1 ms-auto">
        {selectedCount > 0 && (
          <span
            className={`text-sm font-normal ${isOpen ? "text-brand-purple" : "text-gray-500"}`}
          >
            {selectedCount} selected
          </span>
        )}
        <span className={isOpen ? "text-brand-purple" : "text-gray-400"}>
          {isOpen ? ChevronUpIcon : ChevronDownIcon}
        </span>
      </span>
    </button>
  );
}
