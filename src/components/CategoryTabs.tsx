import clsx from "clsx";

type CategoryTabsProps = {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
};

export default function CategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryTabsProps) {
  return (
    <div className="flex overflow-x-auto hide-scrollbar py-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 justify-start sm:justify-center gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={clsx(
            "whitespace-nowrap px-6 py-3 rounded-full font-sans font-medium transition-all duration-300 border-2",
            activeCategory === category
              ? "bg-[var(--color-brand-brown)] text-[var(--color-brand-cream)] border-[var(--color-brand-brown)] shadow-md"
              : "bg-transparent text-[var(--color-brand-brown)] border-[var(--color-brand-brown)]/20 hover:border-[var(--color-brand-brown)] hover:bg-[var(--color-brand-brown)]/5"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
