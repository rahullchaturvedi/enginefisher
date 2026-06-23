import React, { useState, useMemo } from 'react';
import { Search, Wrench, ShieldCheck, HelpCircle, ArrowUpRight, CheckSquare, Layers } from 'lucide-react';
import { PRODUCTS_CATALOG, PRODUCT_CATEGORIES } from '../data';
import { Product } from '../types';

interface ProductCatalogProps {
  onInquireStock: (product: Product) => void;
}

export default function ProductCatalog({ onInquireStock }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Component Categories");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeDetailsId, setActiveDetailsId] = useState<string | null>(null);

  // Filter products based on selected category and search input
  const filteredProducts = useMemo(() => {
    return PRODUCTS_CATALOG.filter((product) => {
      const matchesCategory =
        selectedCategory === "All Component Categories" ||
        product.category === selectedCategory;

      const cleanQuery = searchQuery.toLowerCase().trim();
      const matchesSearch =
        product.name.toLowerCase().includes(cleanQuery) ||
        product.partNumber.toLowerCase().includes(cleanQuery) ||
        product.compatibility.toLowerCase().includes(cleanQuery) ||
        product.description.toLowerCase().includes(cleanQuery);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="products" className="py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            <span>Automotive Parts Catalog</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-primary">
            Genuine Spare Parts Showcase
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Enginefisher manufactures premium spare parts engineered to precise OEM specifications. Examine our product catalog below.
          </p>
          <div className="inline-flex items-center gap-2 p-3 rounded-lg bg-orange-50 border border-brand-accent/20 text-brand-accent text-xs font-medium max-w-lg">
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>
              <strong>Note:</strong> We do not sell retail items directly online. All orders are distributed offline through our authorized regional franchises & dealerships.
            </span>
          </div>
        </div>

        {/* Search and Category Filter Toolbar */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200/60 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto justify-start" id="catalog-category-tabs">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-2 px-4 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-brand-primary text-white shadow'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-brand-primary'
                }`}
              >
                {cat === "All Component Categories" ? "Show All Components" : cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80" id="catalog-search-wrapper">
            <input
              type="text"
              placeholder="Search by part name, model..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 hover:bg-slate-100 focus:bg-white text-slate-800 border border-slate-200 rounded-md py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

        </div>

        {/* Catalog Items Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="products-grid">
            {filteredProducts.map((product) => {
              const isOpen = activeDetailsId === product.id;
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-xl border border-slate-200/70 hover:border-brand-accent/50 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between overflow-hidden relative group"
                  id={`product-card-${product.id}`}
                >
                  {/* Image Placeholder with category theme visual overlay */}
                  <div className="relative bg-slate-900 border-b border-slate-100 p-6 flex flex-col items-center justify-center overflow-hidden h-44 shrink-0">
                    <div className="absolute inset-0 opacity-15">
                      <svg className="w-full h-full text-slate-300" fill="none" viewBox="0 0 100 100" stroke="currentColor" strokeWidth="0.5">
                        <path d="M 0,0 L 100,100 M 0,100 L 100,0" />
                        <circle cx="50" cy="50" r="30" />
                      </svg>
                    </div>

                    <div className="w-12 h-12 rounded-full bg-brand-accent/10 border border-brand-accent/30 flex items-center justify-center text-brand-accent z-10 mb-2 group-hover:rotate-12 transition-transform duration-300">
                      <Layers className="w-6 h-6" />
                    </div>

                    <div className="text-white text-center z-10">
                      <span className="font-mono text-slate-400 text-xs block">{product.partNumber}</span>
                      <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white font-semibold uppercase tracking-wider block mt-1 border border-white/5">
                        {product.category}
                      </span>
                    </div>

                    <span className="absolute top-3 right-3 text-[10px] font-mono text-brand-accent uppercase font-bold tracking-widest bg-brand-primary/80 backdrop-blur px-2 py-1 rounded border border-white/5">
                      Batch-Approved
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div className="space-y-4">
                      
                      {/* Name and Compatibility */}
                      <div>
                        <h3 className="font-heading font-extrabold text-base text-brand-primary leading-snug group-hover:text-brand-accent transition-colors">
                          {product.name}
                        </h3>
                        <div className="mt-2 text-xs text-brand-accent font-semibold flex items-center gap-1.5 bg-orange-50 p-2 rounded border border-brand-accent/10">
                          <span className="text-[10px] uppercase font-bold text-slate-500 shrink-0">FITMENT:</span>
                          <span className="line-clamp-1 text-[11px] text-brand-accent">{product.compatibility}</span>
                        </div>
                      </div>

                      {/* Brief description */}
                      <p className="font-sans text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {product.description}
                      </p>

                      {/* Expandable Technical Specs Drawer */}
                      <div className="border-t border-slate-100 pt-3">
                        <button
                          onClick={() => setActiveDetailsId(isOpen ? null : product.id)}
                          className="text-xs text-brand-primary font-bold hover:text-brand-accent transition-colors flex items-center gap-1.5 focus:outline-none cursor-pointer"
                        >
                          {isOpen ? "Hide Scientific Specifications" : "View Structural Specs"}
                          <ArrowUpRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`} />
                        </button>

                        {isOpen && (
                          <div className="mt-3 bg-slate-50 rounded-lg p-3 border border-slate-200/50 space-y-1.5 animate-slide-down">
                            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1 font-mono">LAB DATA:</div>
                            {product.specifications.map((spec, sIdx) => (
                              <div key={sIdx} className="flex justify-between items-center text-[11px]">
                                <span className="text-slate-500 font-medium">{spec.key}</span>
                                <span className="text-brand-primary font-semibold text-right">{spec.value}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>

                    {/* Action button: Request Wholesale Catalog info */}
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <button
                        onClick={() => onInquireStock(product)}
                        className="w-full bg-brand-primary hover:bg-brand-accent text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                        id={`btn-inquire-${product.id}`}
                      >
                        Inquire Bulk Inventory
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white border border-slate-200/60 rounded-xl max-w-xl mx-auto p-8" id="no-products-found">
            <h3 className="font-heading font-bold text-lg text-brand-primary">No Spare Components Found</h3>
            <p className="font-sans text-xs text-slate-400 mt-2">
              We couldn't locate any products matching "{searchQuery}" under "{selectedCategory}". Try refining your typing.
            </p>
            <button
              onClick={() => { setSelectedCategory("All Component Categories"); setSearchQuery(""); }}
              className="mt-4 bg-brand-accent text-white text-xs font-bold px-4 py-2 rounded uppercase shadow-sm cursor-pointer"
            >
              Reset Search Parameters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
