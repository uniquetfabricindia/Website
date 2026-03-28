"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { RotateCcw, Sparkles } from "lucide-react";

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
  // Women's Specific Props
  exclusiveOnline?: boolean;
  setExclusiveOnline?: (val: boolean) => void;
  selectedCollections?: string[];
  setSelectedCollections?: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedDressStyles?: string[];
  setSelectedDressStyles?: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedPatterns?: string[];
  setSelectedPatterns?: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedBrands?: string[];
  setSelectedBrands?: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedProductTypes?: string[];
  setSelectedProductTypes?: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedFabrics?: string[];
  setSelectedFabrics?: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedFits?: string[];
  setSelectedFits?: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedLengths?: string[];
  setSelectedLengths?: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedOccasions?: string[];
  setSelectedOccasions?: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedWaistRises?: string[];
  setSelectedWaistRises?: (val: string[] | ((prev: string[]) => string[])) => void;
  selectedSleeves?: string[];
  setSelectedSleeves?: (val: string[] | ((prev: string[]) => string[])) => void;
  // Men's Specific Props
  selectedNecks?: string[];
  setSelectedNecks?: (val: string[] | ((prev: string[]) => string[])) => void;
  // Availability
  selectedAvailability?: string[];
  setSelectedAvailability?: (val: string[] | ((prev: string[]) => string[])) => void;
}

const CATEGORY_MAP: Record<string, string[]> = {
  men: ['Tee', 'Polo', 'Hoodie', 'Sweatshirt', 'Cargo', 'Denim', 'Shell', 'Jackets', 'Bomber', 'Parka', 'Vest', 'Joggers', 'Chinos', 'Shorts', 'Tracksuit', 'Windbreaker', 'Trench', 'Blazer'],
  women: ['Crop-Tee', 'Oversized', 'Blazers', 'Knitwear', 'Skirts', 'Dresses', 'Denim', 'Coats', 'Jumpsuit', 'Cardigan', 'Tank', 'Bodysuit', 'Palazzo', 'Trousers', 'Poncho', 'Romper', 'Tunic', 'Wrap'],
  kids: ['Tee', 'Polo', 'Hoodie', 'Shorts', 'Overalls', 'Sets', 'Pyjamas', 'Romper', 'Dungarees', 'Sweatshirt', 'Track', 'Joggers', 'Dress', 'Skirt', 'Jacket', 'Vest', 'Leggings'],
  all: ['Tee', 'Hoodie', 'Cargo', 'Denim', 'Shell', 'Knitwear', 'Jackets', 'Bomber', 'Polo', 'Sweatshirt', 'Joggers', 'Shorts', 'Blazer', 'Vest', 'Windbreaker', 'Trousers', 'Parka', 'Cardigan']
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
  onReset,
  // Women's Props
  exclusiveOnline, setExclusiveOnline,
  selectedCollections, setSelectedCollections,
  selectedDressStyles, setSelectedDressStyles,
  selectedPatterns, setSelectedPatterns,
  selectedBrands, setSelectedBrands,
  selectedProductTypes, setSelectedProductTypes,
  selectedFabrics, setSelectedFabrics,
  selectedFits, setSelectedFits,
  selectedLengths, setSelectedLengths,
  selectedOccasions, setSelectedOccasions,
  selectedWaistRises, setSelectedWaistRises,
  selectedSleeves, setSelectedSleeves,
  // Men's Props
  selectedNecks, setSelectedNecks,
  // Availability
  selectedAvailability, setSelectedAvailability
}: FilterSidebarProps) {

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showMoreTypes, setShowMoreTypes] = useState(false);
  const [showMoreColors, setShowMoreColors] = useState(false);
  const [colorSearch, setColorSearch] = useState("");
  const TRENDING_KEYWORDS = ["Oversized Tee", "Graphic Hoodie", "Noir Denim", "Signature Maroon", "Cargo Shell", "Vintage Black"];

  const subCats = CATEGORY_MAP[category.toLowerCase()] || CATEGORY_MAP.all;
  const isWomen = category.toLowerCase() === 'women';
  const isMen = category.toLowerCase() === 'men';
  const isKids = category.toLowerCase() === 'kids';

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

  // Men's Specific Options
  const m_brands = ['Unique-T Studio', 'Nike', 'Adidas', 'Puma', 'Levis', 'Jack & Jones', 'US Polo Assn'];
  const m_productTypes = ['T-Shirt', 'Shirt', 'Jeans', 'Trousers', 'Shorts', 'Jackets', 'Blazers', 'Suits'];
  const m_fabrics = ['Cotton', 'Polyester', 'Linen', 'Denim', 'Wool', 'Blends'];
  const m_patterns = ['Solid', 'Striped', 'Checked', 'Printed', 'Graphic', 'Colorblock'];
  const m_necks = ['Round Neck', 'V-Neck', 'Polo', 'Mandarin', 'Hooded', 'High Neck'];
  const m_sleeves = ['Short Sleeve', 'Long Sleeve', 'Sleeveless', 'Half Sleeve'];
  const m_occasions = ['Casual', 'Formal', 'Sportswear', 'Party', 'Loungewear'];
  const m_waistRises = ['Mid Rise', 'Low Rise', 'High Rise'];
  const m_fits = ['Regular', 'Slim', 'Oversized', 'Skinny', 'Tapered', 'Relaxed'];

  // Kids' Specific Options
  const k_brands = ['H&M Kids', 'Zara Kids', 'Mothercare', 'Gini & Jony', 'Allen Solly Junior', 'Gap Kids', 'United Colors of Benetton'];
  const k_productTypes = ['T-Shirt', 'Shirt', 'Jeans', 'Trousers', 'Shorts', 'Jackets', 'Dresses', 'Skirts', 'Sets', 'Pyjamas'];
  const k_fabrics = ['Cotton', 'Denim', 'Fleece', 'Wool', 'Blends', 'Jersey'];
  const k_patterns = ['Cartoon', 'Animal', 'Printed', 'Solid', 'Striped', 'Polka Dot', 'Graphic'];
  const k_necks = ['Round Neck', 'V-Neck', 'Polo', 'Hooded', 'Collared'];
  const k_sleeves = ['Short Sleeve', 'Long Sleeve', 'Sleeveless', 'Cap Sleeve'];
  const k_occasions = ['Playtime', 'Party', 'Casual', 'School', 'Sportswear'];
  const k_waistRises = ['Mid Rise', 'Regular Waist', 'Elastic Waist'];
  const k_fits = ['Regular', 'Relaxed', 'Slim', 'Loose'];

  // Helper for toggle
  const toggleItem = (list: string[] | undefined, setList: ((val: string[] | ((prev: string[]) => string[])) => void) | undefined, item: string) => {
    if (!list || !setList) return;
    if (list.includes(item)) {
      setList((prev: string[]) => prev.filter(i => i !== item));
    } else {
      setList((prev: string[]) => [...prev, item]);
    }
  };

  // Calculate product counts for filters
  const { MOCK_PRODUCTS } = require("@/lib/data");

  const getCount = (field: string, value: any) => {
    return MOCK_PRODUCTS.filter((p: any) => {
      const categoryMatch = category === 'all' || category === 'new-arrivals' ? true : p.category.toLowerCase() === category.toLowerCase();

      // Special handling for Availability
      if (field === 'inStock') {
        const matchesAvailability = (value === 'In Stock' && p.inStock) || (value === 'Out of Stock' && !p.inStock);
        return categoryMatch && matchesAvailability;
      }

      // Basic check if field exists and matches
      // For arrays (like colors, sizes) use includes
      // For primitives use ===
      if (Array.isArray(p[field])) {
        return categoryMatch && p[field].includes(value);
      }
      return categoryMatch && p[field] === value;
    }).length;
  };

  const getSubCategoryCount = (subCat: string) => getCount('name', subCat); // Loose match on name for now as per original
  const getSizeCount = (size: string) => getCount('sizes', size);
  const getColorCount = (colorHex: string) => getCount('colors', colorHex);
  const getRatingCount = (minStar: number) => MOCK_PRODUCTS.filter((p: any) => (category === 'all' || category === 'new-arrivals' ? true : p.category.toLowerCase() === category.toLowerCase()) && p.rating >= minStar).length;


  // Checkbox Group Component for cleaner code
  const FilterGroup = ({ title, options, selected, setSelected, fieldName }: { title: string, options: string[], selected?: string[], setSelected?: (val: any) => void, fieldName: string }) => (
    <AccordionItem value={fieldName} className="border-b border-white/10 last:border-0 py-2">
      <AccordionTrigger className="text-slate hover:text-maroon hover:no-underline text-[12px] uppercase tracking-[0.3em] font-black py-6 transition-all">{title}</AccordionTrigger>
      <AccordionContent className="pt-2 pb-6">
        <div className="space-y-4">
          {options.map(opt => (
            <div key={opt} className="flex items-center space-x-5 group/item">
              <Checkbox
                id={`${fieldName}-${opt}`}
                checked={selected?.includes(opt)}
                onCheckedChange={() => toggleItem(selected, setSelected, opt)}
                className="border-slate/20 data-[state=checked]:bg-maroon data-[state=checked]:border-maroon rounded-md w-5 h-5 transition-all group-hover/item:border-maroon/40"
              />
              <Label htmlFor={`${fieldName}-${opt}`} className="text-[11px] uppercase tracking-widest font-black cursor-pointer text-slate/40 group-hover/item:text-slate transition-colors flex items-center justify-between flex-1">
                {opt} <span className="text-slate/20 text-[10px] tabular-nums">[{getCount(fieldName, opt)}]</span>
              </Label>
            </div>
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );

  return (
    <div className="w-full bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_40px_100px_rgba(0,0,0,0.08)] sticky top-32 max-h-[80vh] flex flex-col overflow-hidden z-[90] rounded-[2.5rem] transition-all duration-700">
      {/* Fixed Header */}
      <div className="p-8 pb-8 border-b border-white/20 relative z-20">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1 min-w-0">
            <span className="text-maroon font-black tracking-[0.6em] uppercase text-[9px] mb-3 block truncate">Archive Filter</span>
            <h3 className="font-heading font-black text-3xl text-slate uppercase tracking-tighter italic leading-none">
              Curation <span className="text-maroon not-italic">Logic</span>
            </h3>
          </div>
          <button
            onClick={onReset}
            className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full border border-slate/10 hover:border-maroon/20 hover:bg-white/50 text-slate/60 hover:text-maroon transition-all duration-500 group"
            title="Reset All"
          >
            <RotateCcw size={14} className="group-hover:-rotate-180 transition-transform duration-700" />
          </button>
        </div>
      </div>


      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-10 pb-10 scrollbar-thin scrollbar-thumb-slate/10 scrollbar-track-transparent relative z-10">
        {/* Search Input */}
        <div
          className="py-10 border-b border-white/10 mb-6 group relative z-[50]"
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-black text-maroon mb-6 block">Identify Archetype</span>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Query the Archive..."
              className="w-full bg-white/40 border-2 border-slate/5 py-4 px-6 text-[11px] uppercase tracking-[0.3em] font-black text-slate placeholder:text-slate/20 focus:outline-none focus:border-maroon/20 focus:bg-white/80 transition-all duration-700 rounded-2xl h-auto shadow-inner"
            />
            <div className="absolute top-1/2 right-6 -translate-y-1/2 opacity-20 group-focus-within:opacity-100 group-focus-within:text-maroon transition-all duration-500">
              <Sparkles size={16} />
            </div>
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

        <Accordion type="multiple" defaultValue={["category", "price", "discount", "size", "color", "rating", "exclusive"]} className="space-y-4">

          {/* WOMEN'S EXCLUSIVE: Exclusive Online */}
          {isWomen && (
            <div className="py-4 border-b border-slate/5">
              <div className="flex items-center space-x-4 group">
                <Checkbox
                  id="exclusive-online"
                  checked={exclusiveOnline}
                  onCheckedChange={(checked) => setExclusiveOnline?.(checked as boolean)}
                  className="border-slate/10 data-[state=checked]:bg-maroon data-[state=checked]:border-maroon rounded-sm w-4 h-4"
                />
                <Label htmlFor="exclusive-online" className="text-[11px] uppercase tracking-widest font-bold cursor-pointer text-slate group-hover:text-maroon transition-colors">
                  Exclusive Online
                </Label>
              </div>
            </div>
          )}

          {/* WOMEN'S FILTERS */}
          {isWomen && (
            <>
              <FilterGroup title="Collections" fieldName="collection" options={['Summer 24', 'Winter Icons', 'Essentials', 'Runway Edit', 'Street Luxe']} selected={selectedCollections} setSelected={setSelectedCollections} />
              <FilterGroup title="Dress Style" fieldName="dressStyle" options={['A-Line', 'Bodycon', 'Maxi', 'Midi', 'Mini', 'Wrap', 'Slip']} selected={selectedDressStyles} setSelected={setSelectedDressStyles} />
              <FilterGroup title="Pattern" fieldName="pattern" options={['Solid', 'Floral', 'Striped', 'Checked', 'Abstract', 'Geometric', 'Animal Print']} selected={selectedPatterns} setSelected={setSelectedPatterns} />
              <FilterGroup title="Brand" fieldName="brand" options={['Unique-T Studio', 'Zara', 'H&M', 'Mango', 'Urbanic', 'Vero Moda', 'Only']} selected={selectedBrands} setSelected={setSelectedBrands} />
              <FilterGroup title="Product Type" fieldName="productType" options={['Dress', 'Top', 'Bottom', 'Outerwear', 'Jumpsuit', 'Set']} selected={selectedProductTypes} setSelected={setSelectedProductTypes} />
            </>
          )}


          <AccordionItem value="category" className="border-none">
            <AccordionTrigger className="text-slate hover:text-maroon hover:no-underline text-[11px] uppercase tracking-[0.3em] font-bold py-4">Type</AccordionTrigger>
            <AccordionContent className="pt-2">
              <div className="space-y-4">
                {subCats.slice(0, showMoreTypes ? subCats.length : 6).map((cat) => (
                  <div key={cat} className="flex items-center space-x-4 group">
                    <Checkbox
                      id={cat}
                      checked={selectedSubCats.includes(cat)}
                      onCheckedChange={() => toggleItem(selectedSubCats, setSelectedSubCats, cat)}
                      className="border-slate/10 data-[state=checked]:bg-maroon data-[state=checked]:border-maroon rounded-sm w-4 h-4"
                    />
                    <Label htmlFor={cat} className="text-[11px] uppercase tracking-widest font-medium cursor-pointer text-slate/50 group-hover:text-slate transition-colors flex items-center gap-2">
                      {cat} <span className="text-slate/30 text-[10px]">({getCount('name', cat)})</span>
                    </Label>
                  </div>
                ))}
                {subCats.length > 6 && (
                  <button
                    onClick={() => setShowMoreTypes(!showMoreTypes)}
                    className="w-full text-center py-3 text-[10px] uppercase tracking-[0.3em] font-black text-maroon hover:text-maroon/80 transition-colors border border-slate/10 rounded-xl hover:bg-slate/5"
                  >
                    {showMoreTypes ? '− Show Less' : `+ ${subCats.length - 6} More`}
                  </button>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* MORE WOMEN'S FILTERS */}
          {isWomen && (
            <>
              <FilterGroup title="Fabric" fieldName="fabric" options={['Cotton', 'Polyester', 'Silk', 'Linen', 'Denim', 'Wool', 'Viscose', 'Blends']} selected={selectedFabrics} setSelected={setSelectedFabrics} />
              <FilterGroup title="Fit" fieldName="fit" options={['Regular', 'Slim', 'Oversized', 'Relaxed', 'Skinny', 'Loose']} selected={selectedFits} setSelected={setSelectedFits} />
              <FilterGroup title="Length" fieldName="length" options={['Cropped', 'Regular', 'Long', 'Maxi', 'Mini', 'Midi']} selected={selectedLengths} setSelected={setSelectedLengths} />
              <FilterGroup title="Occasion" fieldName="occasion" options={['Casual', 'Formal', 'Party', 'Workwear', 'Vacation', 'Loungewear']} selected={selectedOccasions} setSelected={setSelectedOccasions} />
              <FilterGroup title="Waist Rise" fieldName="waistRise" options={['High Rise', 'Mid Rise', 'Low Rise']} selected={selectedWaistRises} setSelected={setSelectedWaistRises} />
              <FilterGroup title="Sleeves" fieldName="sleeves" options={['Sleeveless', 'Short Sleeve', 'Long Sleeve', '3/4 Sleeve', 'Cap Sleeve']} selected={selectedSleeves} setSelected={setSelectedSleeves} />
            </>
          )}

          {/* MEN'S FILTERS */}
          {isMen && (
            <>
              <FilterGroup title="Product Type" fieldName="productType" options={m_productTypes} selected={selectedProductTypes} setSelected={setSelectedProductTypes} />
              <FilterGroup title="Fabric" fieldName="fabric" options={m_fabrics} selected={selectedFabrics} setSelected={setSelectedFabrics} />
              <FilterGroup title="Pattern" fieldName="pattern" options={m_patterns} selected={selectedPatterns} setSelected={setSelectedPatterns} />
              <FilterGroup title="Neck" fieldName="neck" options={m_necks} selected={selectedNecks} setSelected={setSelectedNecks} />
              <FilterGroup title="Sleeves" fieldName="sleeves" options={m_sleeves} selected={selectedSleeves} setSelected={setSelectedSleeves} />
              <FilterGroup title="Occasion" fieldName="occasion" options={m_occasions} selected={selectedOccasions} setSelected={setSelectedOccasions} />
              <FilterGroup title="Waist Rise" fieldName="waistRise" options={m_waistRises} selected={selectedWaistRises} setSelected={setSelectedWaistRises} />
              <FilterGroup title="Fit" fieldName="fit" options={m_fits} selected={selectedFits} setSelected={setSelectedFits} />
            </>
          )}

          {/* KIDS' FILTERS */}
          {isKids && (
            <>
              <FilterGroup title="Product Type" fieldName="productType" options={k_productTypes} selected={selectedProductTypes} setSelected={setSelectedProductTypes} />
              <FilterGroup title="Fabric" fieldName="fabric" options={k_fabrics} selected={selectedFabrics} setSelected={setSelectedFabrics} />
              <FilterGroup title="Pattern" fieldName="pattern" options={k_patterns} selected={selectedPatterns} setSelected={setSelectedPatterns} />
              <FilterGroup title="Neck" fieldName="neck" options={k_necks} selected={selectedNecks} setSelected={setSelectedNecks} />
              <FilterGroup title="Sleeves" fieldName="sleeves" options={k_sleeves} selected={selectedSleeves} setSelected={setSelectedSleeves} />
              <FilterGroup title="Occasion" fieldName="occasion" options={k_occasions} selected={selectedOccasions} setSelected={setSelectedOccasions} />
              <FilterGroup title="Waist Rise" fieldName="waistRise" options={k_waistRises} selected={selectedWaistRises} setSelected={setSelectedWaistRises} />
              <FilterGroup title="Fit" fieldName="fit" options={k_fits} selected={selectedFits} setSelected={setSelectedFits} />
            </>
          )}

          {/* Availability Filter */}
          <FilterGroup title="Availability" fieldName="inStock" options={['In Stock', 'Out of Stock']} selected={selectedAvailability} setSelected={setSelectedAvailability} />

          {/* Price Filter */}
          <AccordionItem value="price" className="border-b border-white/10 py-2">
            <AccordionTrigger className="text-slate hover:text-maroon hover:no-underline text-[12px] uppercase tracking-[0.3em] font-black py-6 transition-all">Value Range</AccordionTrigger>
            <AccordionContent className="pt-2 pb-6">
              <div className="px-1">
                <Slider
                  max={15000}
                  step={100}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="mb-6 opacity-80"
                />
                <div className="flex justify-between items-center bg-white/40 p-3 rounded-xl border border-white/60">
                  <span className="text-[10px] font-black text-slate tracking-[0.2em] uppercase italic opacity-40">Min ₹{priceRange[0].toLocaleString()}</span>
                  <span className="text-[11px] font-black text-maroon tracking-tighter italic">₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Discount Filter */}
          <AccordionItem value="discount" className="border-b border-white/10 py-2">
            <AccordionTrigger className="text-slate hover:text-maroon hover:no-underline text-[12px] uppercase tracking-[0.3em] font-black py-6 transition-all">Reduction Logic</AccordionTrigger>
            <AccordionContent className="pt-2 pb-6">
              <div className="px-1">
                <Slider
                  max={80}
                  step={5}
                  value={discountRange}
                  onValueChange={setDiscountRange}
                  className="mb-6 opacity-80"
                />
                <div className="flex justify-start">
                  <span className="text-[11px] font-black text-maroon tracking-tighter italic uppercase">{discountRange[0]}% — {discountRange[1]}% Reduction</span>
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
                    <Label htmlFor={`rating-${star}`} className="text-[11px] uppercase tracking-widest font-medium cursor-pointer text-slate/50 group-hover:text-slate transition-colors flex items-center gap-2">
                      {star}+ Stars <span className="text-slate/30 text-[10px]">({getRatingCount(star)})</span>
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Size Filter */}
          <AccordionItem value="size" className="border-b border-white/10 py-2">
            <AccordionTrigger className="text-slate hover:text-maroon hover:no-underline text-[12px] uppercase tracking-[0.3em] font-black py-6 transition-all">Dimension Archetype</AccordionTrigger>
            <AccordionContent className="pt-2 pb-6">
              <div className="grid grid-cols-4 gap-2">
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
                        "w-full aspect-square flex flex-col items-center justify-center border-2 rounded-xl cursor-pointer transition-all duration-500",
                        selectedSizes.includes(size)
                          ? "bg-maroon text-cream border-maroon shadow-lg scale-110 z-10"
                          : "border-slate/5 bg-white/20 text-slate/40 hover:border-maroon/20 hover:text-maroon"
                      )}
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest">{size}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Color Filter */}
          <AccordionItem value="color" className="border-none">
            <AccordionTrigger className="text-slate hover:text-maroon hover:no-underline text-[11px] uppercase tracking-[0.3em] font-bold py-4">Color</AccordionTrigger>
            <AccordionContent className="pt-2">
              {/* Color Search */}
              <div className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    value={colorSearch}
                    onChange={(e) => setColorSearch(e.target.value)}
                    placeholder="Search colors..."
                    className="w-full bg-slate/5 border border-slate/10 rounded-lg px-3 py-2 text-[10px] uppercase tracking-wider font-medium text-slate placeholder:text-slate/30 focus:outline-none focus:border-maroon transition-all"
                  />
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { hex: '#3b82f6', name: 'Blue' },
                  { hex: '#FFFFFF', name: 'White' },
                  { hex: '#22c55e', name: 'Green' },
                  { hex: '#000080', name: 'Navy Blue' },
                  { hex: '#000000', name: 'Black' },
                  { hex: '#808080', name: 'Grey' },
                  { hex: '#F5F5DC', name: 'Beige' },
                  { hex: '#964B00', name: 'Brown' },
                  { hex: '#ef4444', name: 'Red' },
                  { hex: '#ec4899', name: 'Pink' },
                  { hex: '#556B2F', name: 'Olive' },
                  { hex: '#fbbf24', name: 'Yellow' },
                  { hex: '#800000', name: 'Maroon' },
                  { hex: '#fb923c', name: 'Orange' },
                  { hex: '#fafaf9', name: 'Off White' },
                  { hex: '#b45309', name: 'Rust' },
                  { hex: '#9333ea', name: 'Purple' },
                  { hex: '#303030', name: 'Charcoal' },
                  { hex: '#C3B091', name: 'Khaki' },
                  { hex: '#FFDB58', name: 'Mustard' },
                  { hex: '#008080', name: 'Teal' },
                  { hex: '#FFFDD0', name: 'Cream' },
                  { hex: '#800020', name: 'Burgundy' },
                  { hex: '#FFE5B4', name: 'Peach' },
                  { hex: '#2e8b57', name: 'Sea Green' },
                  { hex: '#FF7F50', name: 'Coral' },
                  { hex: '#D2B48C', name: 'Taupe' },
                  { hex: '#E6E6FA', name: 'Lavender' },
                  { hex: '#FF007F', name: 'Rose' }
                ]
                  .filter(color => color.name.toLowerCase().includes(colorSearch.toLowerCase()))
                  .slice(0, showMoreColors ? undefined : 8)
                  .map((color, idx) => {
                    const count = getColorCount(color.hex);
                    return (
                      <div key={idx} className="flex items-center space-x-3 group">
                        <Checkbox
                          id={`color-${idx}`}
                          checked={selectedColors.includes(color.hex)}
                          onCheckedChange={() => toggleItem(selectedColors, setSelectedColors, color.hex)}
                          className="border-slate/10 data-[state=checked]:bg-maroon data-[state=checked]:border-maroon rounded-sm w-4 h-4"
                        />
                        <div className="flex items-center gap-3 flex-1 cursor-pointer" onClick={() => toggleItem(selectedColors, setSelectedColors, color.hex)}>
                          <div
                            className="w-5 h-5 rounded-full border-2 border-slate/20 shadow-sm flex-shrink-0"
                            style={{ backgroundColor: color.hex }}
                          />
                          <Label htmlFor={`color-${idx}`} className="text-[11px] uppercase tracking-widest font-medium cursor-pointer text-slate/50 group-hover:text-slate transition-colors flex items-center gap-2 flex-1">
                            {color.name} <span className="text-slate/30 text-[10px]">({count})</span>
                          </Label>
                        </div>
                      </div>
                    );
                  })}
                {!colorSearch && (
                  <button
                    onClick={() => setShowMoreColors(!showMoreColors)}
                    className="w-full text-center py-3 text-[10px] uppercase tracking-[0.3em] font-black text-maroon hover:text-maroon/80 transition-colors border border-slate/10 rounded-xl hover:bg-slate/5"
                  >
                    {showMoreColors ? '− Show Less' : '+ More Colors'}
                  </button>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div >
  );
}
