import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COSMETIC_CONCERNS } from '../config/siteConfig';

export function ConcernsShowcase() {
  const [activeId, setActiveId] = useState<string>(COSMETIC_CONCERNS[0].id);

  const activeConcern =
    COSMETIC_CONCERNS.find((item) => item.id === activeId) ?? COSMETIC_CONCERNS[0];

  return (
    <div className="flex flex-col justify-between">
      <div>
        <p className="text-[13px] font-semibold text-lima">
          Temas comuns de orientação cosmética
        </p>
        <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-white/90">
          Selecione um tema para ver como ele é abordado na montagem da rotina.
        </p>

        <div
          role="tablist"
          aria-label="Queixas comuns abordadas como orientação cosmética"
          className="mt-6 divide-y divide-white/18 border-y border-white/18"
        >
          {COSMETIC_CONCERNS.map((concern, index) => {
            const isSelected = concern.id === activeConcern.id;
            const itemNumber = String(index + 1).padStart(2, '0');
            return (
              <div key={concern.id}>
                <button
                  type="button"
                  role="tab"
                  id={`tab-${concern.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${concern.id}`}
                  onClick={() => setActiveId(concern.id)}
                  className={`flex min-h-[48px] w-full items-center justify-between gap-4 py-3 text-left transition-colors duration-150 focus-visible:outline-lima ${
                    isSelected ? 'text-white' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-lima' : 'text-white/60'
                      }`}
                    >
                      {itemNumber}
                    </span>
                    <span
                      className={`text-[16px] sm:text-[17px] ${
                        isSelected ? 'font-semibold' : 'font-normal'
                      }`}
                    >
                      {concern.label}
                    </span>
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                      isSelected ? 'translate-x-0.5 text-lima' : 'text-white/45'
                    }`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={`panel-${concern.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${concern.id}`}
                  className="accordion-panel"
                  data-open={isSelected}
                >
                  <div className="accordion-inner">
                    <div className="pb-4 pl-8 sm:pl-9">
                      <p className="text-[13px] font-semibold text-lima">
                        {concern.focus}
                      </p>
                      <p className="mt-1.5 max-w-prose text-[14.5px] leading-relaxed text-white/92">
                        {concern.guidance}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-5 text-[13px] leading-relaxed text-white/82">
        Todas essas queixas são trabalhadas exclusivamente como temas de orientação cosmética, sem promessa de resultados garantidos.
      </p>
    </div>
  );
}
