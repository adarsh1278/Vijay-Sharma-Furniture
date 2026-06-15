"use client";

import { Plus, X } from "lucide-react";
import type { ProductProperty } from "@/lib/products/types";

interface PropertyEditorProps {
  value: ProductProperty[];
  onChange: (properties: ProductProperty[]) => void;
}

const suggestions = ["Wood", "Size", "Finish", "Seating", "Warranty", "Storage"];

export function PropertyEditor({ value, onChange }: PropertyEditorProps) {
  function update(index: number, field: keyof ProductProperty, fieldValue: string) {
    const next = value.map((property, i) =>
      i === index ? { ...property, [field]: fieldValue } : property
    );
    onChange(next);
  }

  function add(label = "") {
    onChange([...value, { label, value: "" }]);
  }

  function remove(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  return (
    <div>
      <div className="space-y-2">
        {value.map((property, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              value={property.label}
              onChange={(event) => update(index, "label", event.target.value)}
              placeholder="Property"
              className="field-input flex-1"
            />
            <input
              value={property.value}
              onChange={(event) => update(index, "value", event.target.value)}
              placeholder="Detail"
              className="field-input flex-1"
            />
            <button
              type="button"
              onClick={() => remove(index)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-slate hover:border-danger hover:text-danger transition-colors"
              aria-label="Remove property"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => add()}
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brass hover:text-clay transition-colors"
      >
        <Plus size={16} />
        Add property
      </button>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => add(suggestion)}
            className="rounded-full border border-line px-3 py-1 text-xs text-slate hover:border-ink hover:text-ink transition-colors"
          >
            + {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
