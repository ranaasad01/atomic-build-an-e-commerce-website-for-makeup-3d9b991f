"use client";

import { useState } from "react";
import { X, ChevronDown, ChevronRight } from 'lucide-react';
import { Category, SkinTone } from "@/lib/types";
import { brands } from "@/lib/mockData";

interface FilterSidebarProps {
  selectedCategories: Category[];
  selectedBrands: string[];
  priceRange: [number, number];
  selectedSkinTones: SkinTone[];
  inStockOnly: boolean;
  onCategoryChange: (cat: Category) => void;
  onBrandChange: (brand: string) => void;
  onPriceChange: (range: [number, number]) => void;
  onSkinToneChange: (tone: SkinTone) => void;
  onInStockChange: (val: boolean) => void;
  onClearAll: () => void;
}

const categories: Category[] = ["Lips", "Eyes", "Face", "Skincare", "Brushes", "Sets", "Gifts"];
const skinTones: SkinTone[] = ["Fair", "Light", "Medium", "Tan", "Deep", "Rich"];
const skinToneColors: Record<SkinTone, string> = {
  Fair: "#F5E6D3",
  Light: "#EDD9C0",
  Medium: "#D4A574",
  Tan: "#C68642",
  Deep: "#A0522D",
  Rich: "#4A2C17",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-gray-100 pb-4 mb-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-sm font-semibold text-gray-800 mb-3"
      >
        {title}
        {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>
      {open && children}
    </div>
  );
}

export default function FilterSidebar({
  selectedCategories,
  selectedBrands,
  priceRange,
  selectedSkinTones,
  inStockOnly,
  onCategoryChange,
  onBrandChange,
  onPriceChange,
  onSkinToneChange,
  onInStockChange,
  onClearAll,
}: FilterSidebarProps) {
  const hasFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    selectedSkinTones.length > 0 ||
    inStockOnly ||
    priceRange[0] > 0 ||
    priceRange[1] < 200;

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-serif text-lg font-semibold text-gray-900">Filters</h3>
        {hasFilters && (
          <button
            onClick={onClearAll}
            className="text-xs text-pink-700 hover:text-pink-800 font-medium flex items-center gap-1"
          >
            <X className="w-3 h-3" /> Clear all
          </button>
        )}
      </div>

      <Section title="Category">
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => onCategoryChange(cat)}
                className="w-4 h-4 rounded border-gray-300 text-pink-700 focus:ring-pink-400"
              />
              <span className="text-sm text-gray-700 group-hover:text-pink-700 transition-colors">
                {cat}
              </span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Price Range">
        <div className="space-y-3">
          <div className="flex justify-between text-sm text-gray-600">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
          <input
            type="range"
            min={0}
            max={200}
            value={priceRange[1]}
            onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
            className="w-full"
          />
          <div className="flex gap-2">
            <input
              type="number"
              value={priceRange[0]}
              onChange={(e) => onPriceChange([Number(e.target.value), priceRange[1]])}
              className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-pink-300"
              placeholder="Min"
              min={0}
              max={priceRange[1]}
            />
            <input
              type="number"
              value={priceRange[1]}
              onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
              className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-pink-300"
              placeholder="Max"
              min={priceRange[0]}
              max={200}
            />
          </div>
        </div>
      </Section>

      <Section title="Brand">
        <div className="space-y-2">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => onBrandChange(brand)}
                className="w-4 h-4 rounded border-gray-300 text-pink-700 focus:ring-pink-400"
              />
              <span className="text-sm text-gray-700 group-hover:text-pink-700 transition-colors">
                {brand}
              </span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Skin Tone">
        <div className="flex flex-wrap gap-2">
          {skinTones.map((tone) => (
            <button
              key={tone}
              onClick={() => onSkinToneChange(tone)}
              className="flex flex-col items-center gap-1 group"
              title={tone}
            >
              <div
                className="w-8 h-8 rounded-full border-2 transition-all"
                style={{
                  backgroundColor: skinToneColors[tone],
                  borderColor: selectedSkinTones.includes(tone) ? "#BE185D" : "transparent",
                  boxShadow: selectedSkinTones.includes(tone) ? "0 0 0 2px #BE185D" : "none",
                }}
              />
              <span className="text-[10px] text-gray-500">{tone}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Availability">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
            className="w-4 h-4 rounded border-gray-300 text-pink-700 focus:ring-pink-400"
          />
          <span className="text-sm text-gray-700">In Stock Only</span>
        </label>
      </Section>
    </aside>
  );
}