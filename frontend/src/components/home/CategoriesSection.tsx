import React from 'react';
import { Layers, ArrowRight, Sprout, Flame, Sparkles } from 'lucide-react';

interface CategoriesProps {
  onSelectCategory: (categoryName: string) => void;
}

export const CategoriesSection: React.FC<CategoriesProps> = ({ onSelectCategory }) => {
  const categories = [
    {
      id: 'groundnuts',
      name: 'Magfadi (Groundnuts & Peanuts)',
      icon: Sprout,
      tag: 'Core Gujarat Export',
      description:
        'Saurashtra’s finest HPS groundnuts. Cleaned, graded, and moisture-controlled kernels in Bold and Java counts for global edible and confectionery markets.',
      items: ['Bold Peanuts (40/50, 50/60, 60/70 counts)', 'Java Peanuts (Small sweet kernels)', 'TJ & G20 Saurashtra Varieties', 'Aflatoxin-Tested Kernels in Vacuum Packs'],
      color: 'border-l-4 border-[#356859]',
      accentBg: 'bg-[#356859]/10 text-[#356859]',
      buttonColor: 'bg-[#356859] text-white hover:bg-[#284f43]',
    },
    {
      id: 'spices',
      name: 'Authentic Indian Spices (Masala)',
      icon: Flame,
      tag: 'Unjha & Gujarat Mandi',
      description:
        'Direct procurement from Gujarat’s world-famous spice markets. Cleaned, unadulterated whole spices and ground powders with rich aroma and high volatile oil.',
      items: ['Cumin Seeds (Jeera - 99.5% Sortex Clean)', 'Coriander Seeds (Dhaniya - Eagle/Scooter)', 'Turmeric Fingers & Pure Powder (Haldi)', 'Red Chilli (Whole Stemless & Ground Powder)'],
      color: 'border-l-4 border-[#D6A65D]',
      accentBg: 'bg-[#D6A65D]/15 text-[#9e7534]',
      buttonColor: 'bg-[#D6A65D] text-[#102A43] hover:bg-[#c4954d]',
    },
    {
      id: 'upcoming',
      name: 'Future Indian Commodities',
      icon: Sparkles,
      tag: 'Expanding Lineup',
      description:
        'Building our startup pipeline with India’s leading agro commodities to support our overseas clients with consolidated container shipments.',
      items: ['Natural & Hulled White Sesame Seeds (Til)', 'Castor Seeds & Derivatives', 'Basmati & Non-Basmati Rice', 'Selected Indian Grains & Pulses'],
      color: 'border-l-4 border-[#102A43]',
      accentBg: 'bg-[#102A43]/5 text-[#102A43]',
      buttonColor: 'bg-[#102A43] text-white hover:bg-[#1b3d5f]',
    },
  ];

  return (
    <section id="categories" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#102A43]/5 text-[#102A43] text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-[#D6A65D]" />
            What We Export
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] font-['Manrope']">
            Specialized in Gujarat&apos;s Finest Agro Exports
          </h2>
          <p className="text-base text-slate-600">
            Focused on Saurashtra Magfadi and Gujarat Masala, with plans to expand across India&apos;s rich agricultural catalog.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className={`bg-[#F5F3EE] rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${cat.color}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${cat.accentBg}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/80 text-slate-700 shadow-sm">
                      {cat.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-['Manrope'] text-[#102A43] mb-3">
                    {cat.name}
                  </h3>

                  <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="space-y-2 mb-8">
                    <span className="text-xs uppercase font-bold text-slate-500 tracking-wider block">
                      Offerings:
                    </span>
                    {cat.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-medium text-[#263445]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D6A65D]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onSelectCategory(cat.name)}
                  className={`w-full py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${cat.buttonColor}`}
                >
                  Explore {cat.name.split(' ')[0]}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
