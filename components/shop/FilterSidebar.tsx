"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface FilterSidebarProps {
  category: string;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  priceRange: number[];
  setPriceRange: (val: number[]) => void;
  discountRange: number[];
  setDiscountRange: (val: number[]) => void;
  selectedSizes: string[];
  setSelectedSizes: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedColors: string[];
  setSelectedColors: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedSubCats: string[];
  setSelectedSubCats: (val: string[] | ((prev: string[]) => string[])) => void;
  minRating: number;
  setMinRating: (val: number) => void;
  onReset: () => void;
}

const CATEGORY_MAP: Record<string, string[]> = {
  men: ['Tee', 'Polo', 'Hoodie', 'Sweatshirt', 'Cargo', 'Denim', 'Shell', 'Jackets'],
  women: ['Crop-Tee', 'Oversized', 'Blazers', 'Knitwear', 'Skirts', 'Dresses', 'Denim', 'Coats'],
  kids: ['Tee', 'Polo', 'Hoodie', 'Shorts', 'Overalls', 'Sets', 'Pyjamas'],
  all: ['Tee', 'Hoodie', 'Cargo', 'Denim', 'Shell', 'Knitwear', 'Jackets']
};

export default function FilterSidebar({
  category,
  searchQuery, setSearchQuery,
  priceRange, setPriceRange,
  discountRange, setDiscountRange,
  selectedSizes, setSelectedSizes,
  selectedColors, setSelectedColors,
  selectedSubCats, setSelectedSubCats,
  minRating, setMinRating,
  onReset
}: FilterSidebarProps) {

  const [showSuggestions, setShowSuggestions] = useState(false);
  const TRENDING_KEYWORDS = ["Oversized Tee", "Graphic Hoodie", "Noir Denim", "Signature Maroon", "Cargo Shell", "Vintage Black"];

  const subCats = CATEGORY_MAP[category.toLowerCase()] || CATEGORY_MAP.all;

  // Category Intent Detection for Sidebar Search
  const getCurationHelp = () => {
    const lowerTerm = searchQuery.toLowerCase();
    let targetCategory = "";
    if (lowerTerm.includes("men")) targetCategory = "Men";
    else if (lowerTerm.includes("women")) targetCategory = "Women";
    else if (lowerTerm.includes("kids")) targetCategory = "Kids";

    const filteredKeywords = TRENDING_KEYWORDS.filter(k =>
      k.toLowerCase().includes(lowerTerm) ||
      (targetCategory && k.toLowerCase().includes(targetCategory.toLowerCase()))
    );

    // Filter MOCK_PRODUCTS for direct hits in sidebar
    const { MOCK_PRODUCTS } = require("@/lib/data");
    const directHits = MOCK_PRODUCTS.filter((p: any) => {
      const matchesName = p.name.toLowerCase().includes(lowerTerm);
      const matchesCategory = targetCategory ? p.category === targetCategory : true;
      return matchesName && matchesCategory;
    }).slice(0, 3);

    return { filteredKeywords, directHits, targetCategory };
  };

  const { filteredKeywords, directHits, targetCategory } = getCurationHelp();

  const toggleItem = (list: string[], setList: (val: string[] | ((prev: string[]) => string[])) => void, item: string) => {
    if (list.includes(item)) {
      setList((prev: string[]) => prev.filter(i => i !== item));
    } else {
      setList((prev: string[]) => [...prev, item]);
    }
  };

  return (
    <div className="w-full bg-white rounded-[2.5rem] border border-slate/5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] sticky top-32 max-h-[75vh] flex flex-col overflow-hidden z-[90]">
      {/* Fixed Header */}
      <div className="p-10 pb-6 border-b border-slate/5 relative z-20 bg-white">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-maroon font-black tracking-[0.5em] uppercase text-[9px] mb-2 block">Curation</span>
            <h3 className="font-body font-light text-xl text-slate uppercase tracking-widest">Filters</h3>
          </div>
          <button
            onClick={onReset}
            className="text-[9px] bg-slate text-cream px-6 py-3 rounded-full font-black uppercase tracking-[0.2em] hover:bg-maroon transition-all shadow-lg active:scale-95"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-10 pb-10 scrollbar-thin scrollbar-thumb-slate/10 scrollbar-track-transparent relative z-10">
        {/* Search Input - Architectural Style */}
        <div
          className="py-8 border-b border-slate/5 mb-4 group relative z-[50]"
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
        >
          <span className="text-[9px] uppercase tracking-[0.4em] font-black text-maroon mb-4 block">Identify Piece</span>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Archive..."
              className="w-full bg-transparent border-none border-b border-slate/10 py-3 text-[11px] uppercase tracking-[0.2em] font-bold text-slate placeholder:text-slate/20 focus:outline-none focus:border-maroon transition-all duration-500 rounded-none h-auto"
            />
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-maroon group-focus-within:w-full transition-all duration-500" />
          </div>

          {/* Suggestions Tooltip - Enhanced with Previews */}
          {showSuggestions && (searchQuery.length > 0 || filteredKeywords.length > 0) && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate/5 rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] p-6 z-[60] animate-in fade-in slide-in-from-top-2 duration-300 backdrop-blur-3xl">
              <div className="space-y-6">
                <div>
                  <span className="text-maroon font-black tracking-[0.4em] uppercase text-[8px] mb-3 block">Guidance {targetCategory && `(${targetCategory})`}</span>
                  <div className="flex flex-wrap gap-2">
                    {filteredKeywords.map((keyword, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSearchQuery(keyword)}
                        className="text-left py-2 px-3 bg-slate/5 hover:bg-maroon hover:text-cream rounded-lg text-[9px] uppercase font-bold tracking-widest text-slate/60 transition-all duration-300"
                      >
                        {keyword}
                      </button>
                    ))}
                  </div>
                </div>

                {directHits.length > 0 && (
                  <div className="pt-4 border-t border-slate/5">
                    <span className="text-slate/30 font-black tracking-[0.4em] uppercase text-[8px] mb-3 block">Archive Hits</span>
                    <div className="space-y-3">
                      {directHits.map((hit: any) => (
                        <button
                          key={hit.id}
                          onClick={() => setSearchQuery(hit.name)}
                          className="w-full flex items-center gap-3 p-2 hover:bg-slate/5 rounded-xl transition-all text-left"
                        >
                          <div className="w-8 h-8 rounded-lg overflow-hidden bg-slate/5 flex-shrink-0">
                            <img src={hit.image} alt="" className="w-full h-full object-cover" />
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-widest text-slate truncate">{hit.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <Accordion type="multiple" defaultValue={["category", "price", "discount", "size", "color", "rating"]} className="space-y-4">
          {/* Sub-Category Filter */}
          <AccordionItem value="category" className="border-none">
            <AccordionTrigger className="text-slate hover:text-maroon hover:no-underline text-[11px] uppercase tracking-[0.3em] font-bold py-4">Type</AccordionTrigger>
            <AccordionContent className="pt-2">
              <div className="space-y-4">
                {subCats.map((cat) => (
                  <div key={cat} className="flex items-center space-x-4 group">
                    <Checkbox
                      id={cat}
                      checked={selectedSubCats.includes(cat)}
                      onCheckedChange={() => toggleItem(selectedSubCats, setSelectedSubCats, cat)}
                      className="border-slate/10 data-[state=checked]:bg-maroon data-[state=checked]:border-maroon rounded-sm w-4 h-4"
                    />
                    <Label htmlFor={cat} className="text-[11px] uppercase tracking-widest font-medium cursor-pointer text-slate/50 group-hover:text-slate transition-colors">{cat}</Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Price Filter */}
          <AccordionItem value="price" className="border-none">
            <AccordionTrigger className="text-slate hover:text-[#FF3B5C] hover:no-underline text-[12px] uppercase tracking-[0.2em] font-black py-4">Price</AccordionTrigger>
            <AccordionContent className="pt-2">
              <div className="px-1">
                <Slider
                  max={15000}
                  step={100}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="mb-4"
                />
                <div className="flex justify-start">
                  <span className="text-sm font-black text-slate tracking-tight">₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Discount Filter */}
          <AccordionItem value="discount" className="border-none">
            <AccordionTrigger className="text-slate hover:text-[#FF3B5C] hover:no-underline text-[12px] uppercase tracking-[0.2em] font-black py-4">Reduction</AccordionTrigger>
            <AccordionContent className="pt-2">
              <div className="px-1">
                <Slider
                  max={80}
                  step={5}
                  value={discountRange}
                  onValueChange={setDiscountRange}
                  className="mb-4"
                />
                <div className="flex justify-start">
                  <span className="text-sm font-black text-slate tracking-tight">{discountRange[0]}% - {discountRange[1]}% OFF</span>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Rating Filter */}
          <AccordionItem value="rating" className="border-none">
            <AccordionTrigger className="text-slate hover:text-maroon hover:no-underline text-[11px] uppercase tracking-[0.3em] font-bold py-4">Min. Rating</AccordionTrigger>
            <AccordionContent className="pt-2">
              <div className="space-y-4">
                {[4, 4.5].map((star) => (
                  <div key={star} className="flex items-center space-x-4 group">
                    <Checkbox
                      id={`rating-${star}`}
                      checked={minRating === star}
                      onCheckedChange={() => setMinRating(minRating === star ? 0 : star)}
                      className="border-slate/10 data-[state=checked]:bg-maroon data-[state=checked]:border-maroon rounded-sm w-4 h-4"
                    />
                    <Label htmlFor={`rating-${star}`} className="text-[11px] uppercase tracking-widest font-medium cursor-pointer text-slate/50 group-hover:text-slate transition-colors">
                      {star}+ Stars Selection
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Size Filter */}
          <AccordionItem value="size" className="border-none">
            <AccordionTrigger className="text-slate hover:text-maroon hover:no-underline text-[11px] uppercase tracking-[0.3em] font-bold py-4">Size</AccordionTrigger>
            <AccordionContent className="pt-2">
              <div className="grid grid-cols-3 gap-3">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', 'Free'].map((size) => (
                  <div key={size} className="flex items-center justify-center">
                    <Checkbox
                      id={`size-${size}`}
                      className="sr-only"
                      checked={selectedSizes.includes(size)}
                      onCheckedChange={() => toggleItem(selectedSizes, setSelectedSizes, size)}
                    />
                    <Label
                      htmlFor={`size-${size}`}
                      className={cn(
                        "w-full py-4 flex items-center justify-center border border-slate/5 rounded-xl cursor-pointer hover:bg-slate/5 transition-all text-[10px] font-bold uppercase tracking-widest",
                        selectedSizes.includes(size) ? "bg-slate text-cream border-slate" : "text-slate/40"
                      )}
                    >
                      {size}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Color Filter */}
          <AccordionItem value="color" className="border-none">
            <AccordionTrigger className="text-slate hover:text-maroon hover:no-underline text-[11px] uppercase tracking-[0.3em] font-bold py-4">Tone Pool</AccordionTrigger>
            <AccordionContent className="pt-2">
              <div className="flex flex-wrap gap-4">
                {[
                  { hex: '#000000', name: 'Obsidian' },
                  { hex: '#FFFFFF', name: 'Ghost' },
                  { hex: '#808080', name: 'Concrete' },
                  { hex: '#303030', name: 'Anthracite' },
                  { hex: '#800000', name: 'Deep Maroon' },
                  { hex: '#556B2F', name: 'Olive' },
                  { hex: '#000080', name: 'Navy' },
                  { hex: '#C2B280', name: 'Sand' },
                  { hex: '#B5A642', name: 'Brass' }
                ].map((color, idx) => (
                  <button
                    key={idx}
                    title={color.name}
                    onClick={() => toggleItem(selectedColors, setSelectedColors, color.hex)}
                    className={cn(
                      "w-8 h-8 rounded-full border shadow-sm hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-maroon focus:ring-offset-2",
                      selectedColors.includes(color.hex) ? "ring-2 ring-maroon ring-offset-2 border-transparent" : "border-slate/10"
                    )}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
