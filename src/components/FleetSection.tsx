import { useState } from 'react';
import { ArrowRight, Check, Truck, X } from 'lucide-react';
import {
  FLEET_ITEMS,
  FleetCategory,
  FleetItem,
  Language,
  UI_COPY,
} from '../data/profileData';

interface FleetSectionProps {
  lang: Language;
  onBookUnit: (item: FleetItem) => void;
}

export function FleetSection({ lang, onBookUnit }: FleetSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FleetCategory>('all');
  const [selectedItem, setSelectedItem] = useState<FleetItem | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[lang].fleet;

  const filteredItems =
    activeFilter === 'all'
      ? FLEET_ITEMS
      : FLEET_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section id="fleet" className="py-16 lg:py-24 bg-[#F8F9FC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D96248]">{copy.kicker}</p>
            <h2
              className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#171B42] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {copy.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">{copy.lead}</p>
          </div>

          {/* Interactive Segmented Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter fleet by division"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start lg:self-auto"
          >
            {copy.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#3B4287] text-white'
                      : 'text-slate-700 hover:text-[#171B42]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fleet Summary Strip Highlighting 20+ Trailers */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 border border-slate-200 rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <div className="px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500">
                {lang === 'bn' ? 'সক্রিয় ট্রেইলার সংখ্যা' : 'Active Trailer Fleet'}
              </div>
              <div className="font-display font-bold text-xl text-[#171B42] tabular-nums">
                {lang === 'bn' ? '২০+ ট্রেইলার' : '20+ Trailers'}
              </div>
            </div>
            <span className="font-mono text-xs text-[#D96248] font-semibold">
              20ft · 40ft · Low-Bed
            </span>
          </div>

          <div className="px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500">
                {lang === 'bn' ? 'মোবাইল ক্রেন সক্ষমতা' : 'Mobile Crane Capacity'}
              </div>
              <div className="font-display font-bold text-xl text-[#171B42] tabular-nums">
                {lang === 'bn' ? '১০–১০০+ টন' : '10–100+ Tons'}
              </div>
            </div>
            <span className="font-mono text-xs text-[#3B4287] font-semibold">
              24/7 Rigging
            </span>
          </div>

          <div className="px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500">
                {lang === 'bn' ? 'নদী ও ড্রেজিং সাপ্লাই' : 'River Extraction Supply'}
              </div>
              <div className="font-display font-bold text-xl text-[#171B42]">
                {lang === 'bn' ? 'বার্জ ও ড্রেজার' : 'Barges & Dredgers'}
              </div>
            </div>
            <span className="font-mono text-xs text-[#3B4287] font-semibold">
              4 River Basins
            </span>
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const hasErr = imgErrors[item.id];
            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#3B4287]/45"
              >
                <div>
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden border-b border-slate-100 ${
                      item.containImage ? 'bg-white p-4' : 'bg-slate-100'
                    }`}
                  >
                    {!hasErr ? (
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className={`w-full h-full ${
                          item.containImage ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-500">
                        <Truck className="w-8 h-8" aria-hidden="true" />
                        <span className="text-xs font-medium">{item.name[lang]}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 sm:p-6">
                    {/* Clean unboxed metadata with typographic separator */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 font-medium">
                      <span>{item.typeLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[#3B4287] font-semibold tabular-nums">
                        {item.capacitySpec[lang]}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display font-bold text-lg text-[#171B42]">
                      {item.name[lang]}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {item.description[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-xs sm:text-sm font-medium text-slate-600 hover:text-[#171B42] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1.5"
                  >
                    {copy.viewSpecs}
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookUnit(item)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#3B4287] hover:text-white bg-[#3B4287]/8 hover:bg-[#3B4287] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{copy.bookUnit}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Equipment Detail Modal (User-Triggered Only) */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="fleet-modal-title"
          className="fixed inset-0 z-50 bg-[#0D102A]/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {selectedItem.typeLabel[lang]} ·{' '}
                  <span className="font-mono text-[#3B4287] font-semibold tabular-nums">
                    {selectedItem.capacitySpec[lang]}
                  </span>
                </p>
                <h3
                  id="fleet-modal-title"
                  className="font-display font-bold text-xl text-[#171B42]"
                >
                  {selectedItem.name[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label={copy.closeSpecs}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#171B42] hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div
                className={`sm:col-span-5 aspect-[4/3] sm:aspect-auto border-b sm:border-b-0 sm:border-r border-slate-200 ${
                  selectedItem.containImage ? 'bg-white p-4' : 'bg-slate-100'
                }`}
              >
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name[lang]}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${
                    selectedItem.containImage ? 'object-contain' : 'object-cover'
                  }`}
                />
              </div>

              <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedItem.description[lang]}
                  </p>

                  <h4 className="mt-5 text-xs font-semibold text-[#171B42]">
                    {lang === 'bn' ? 'প্রধান ব্যবহারের ক্ষেত্র' : 'Operational Applications'}
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {selectedItem.applications[lang].map((app) => (
                      <li
                        key={app}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <Check
                          className="w-4 h-4 text-[#D96248] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copy.closeSpecs}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const target = selectedItem;
                      setSelectedItem(null);
                      onBookUnit(target);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#D96248] hover:bg-[#C25138] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{copy.bookUnit}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
