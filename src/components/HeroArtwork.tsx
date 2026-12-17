import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

/**
 * Composição visual orgânica do início (sem fotos de banco de imagem).
 * Caso deseje substituir pelo seu próprio banner fotográfico no futuro,
 * basta renderizar uma tag <img> dentro deste contêiner.
 */
export function HeroArtwork() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className="relative flex h-full min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-lavanda-borda bg-lavanda-suave p-6 sm:min-h-[430px] sm:p-8 lg:min-h-[490px] lg:p-10">
      {/* Formas orgânicas vetoriais inspiradas nos traços da marca DERMOÔH */}
      <svg
        viewBox="0 0 560 540"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-40 160C45 45 215 -10 365 40C475 76 555 170 590 290V-20H-40V160Z"
          fill="#E1D8FF"
          fillOpacity="0.65"
        />
        <path
          d="M-20 430C95 360 220 355 340 415C440 465 515 470 590 420V560H-20V430Z"
          fill="#D8CEFF"
          fillOpacity="0.45"
        />
        <path
          d="M72 94C185 38 355 36 456 108"
          stroke="#7550D8"
          strokeOpacity="0.28"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M44 410C108 456 205 468 292 442"
          stroke="#3155D9"
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Motivo minimalista de brilho e gota */}
        <path
          d="M476 74C476 89 481 94 496 94C481 94 476 99 476 114C476 99 471 94 456 94C471 94 476 89 476 74Z"
          fill="#C7ED70"
        />
        <path
          d="M84 344C84 356 76 364 68 370C76 376 84 384 84 396C84 384 92 376 100 370C92 364 84 356 84 344Z"
          stroke="#7550D8"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
        <circle cx="496" cy="396" r="34" stroke="#A99AFF" strokeOpacity="0.45" strokeWidth="1.5" />
      </svg>

      {/* Cabeçalho editorial discreto */}
      <div className="relative z-10 flex items-center justify-between gap-4 text-[13px] text-tinta-suave">
        <span>Consultoria dermocosmética</span>
        <span aria-hidden="true" className="h-[1px] flex-1 bg-roxo/15" />
        <span className="text-azul-escuro font-semibold">Rotina sob medida</span>
      </div>

      {/* Cartão central branco exibindo o logotipo oficial completo */}
      <div className="relative z-10 my-6 flex items-center justify-center rounded-2xl border border-white/80 bg-white px-6 py-8 shadow-[0_24px_54px_-32px_rgba(117,80,216,0.28)] sm:px-10 sm:py-11">
        {!logoFailed ? (
          <img
            src={SITE_CONFIG.brand.logoUrl}
            alt={SITE_CONFIG.brand.logoAlt}
            referrerPolicy="no-referrer"
            onError={() => setLogoFailed(true)}
            className="h-auto w-full max-w-[390px] object-contain mix-blend-multiply"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <BrandMark tone="dark" />
            <p className="text-sm text-tinta-suave">{SITE_CONFIG.brand.tagline}</p>
          </div>
        )}
      </div>

      {/* Três pilares silenciosos da organização de rotina */}
      <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-roxo/15 pt-5">
        <div>
          <p className="text-[12px] font-semibold text-roxo tabular-nums">Manhã</p>
          <p className="mt-1 text-[13px] leading-snug text-tinta-suave">Limpeza e proteção</p>
        </div>
        <div>
          <p className="text-[12px] font-semibold text-roxo tabular-nums">Noite</p>
          <p className="mt-1 text-[13px] leading-snug text-tinta-suave">Cuidado e conforto</p>
        </div>
        <div>
          <p className="text-[12px] font-semibold text-roxo tabular-nums">Ativos</p>
          <p className="mt-1 text-[13px] leading-snug text-tinta-suave">Escolha consciente</p>
        </div>
      </div>
    </div>
  );
}
