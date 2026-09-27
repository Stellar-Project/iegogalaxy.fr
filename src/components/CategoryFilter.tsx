import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface CategoryFilterProps {
  categories: string[];
  active: string | null;
  onChange: (cat: string | null) => void;
  className?: string;
}

export default function CategoryFilter({
  categories,
  active,
  onChange,
  className = "",
}: CategoryFilterProps) {
  if (categories.length <= 1) return null;

  const value = active ? [active] : [];

  return (
    <ToggleGroup
      value={value}
      onValueChange={(val) => onChange(val[0] || null)}
      className={`flex flex-wrap justify-center gap-2 ${className}`}
    >
      <ToggleGroupItem
        value=""
        variant="outline"
        className="text-xs px-3.5 py-1.5 rounded-full data-[state=on]:bg-primary/15 data-[state=on]:text-primary data-[state=on]:border-primary/40"
      >
        Toutes
      </ToggleGroupItem>

      {categories.map((cat) => (
        <ToggleGroupItem
          key={cat}
          value={cat}
          variant="outline"
          className="text-xs px-3.5 py-1.5 rounded-full data-[state=on]:bg-primary/15 data-[state=on]:text-primary data-[state=on]:border-primary/40"
        >
          {cat}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
