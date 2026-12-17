import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

/**
 * Espaço reservado para a foto da consultora.
 * Para adicionar sua foto, salve o arquivo em /public/assets/ e atualize
 * `consultant.photoUrl` em src/config/siteConfig.ts.
 */
export function ConsultantPhoto() {
  const [imageError, setImageError] = useState(false);
  const photoUrl = SITE_CONFIG.consultant.photoUrl.trim();
  const hasPhoto = photoUrl.length > 0 && !imageError;

  return (
    <figure className="flex h-full flex-col">
      <div className="relative flex aspect-[4/5] w-full flex-1 items-center justify-center overflow-hidden rounded-t-[10rem] rounded-b-[2rem] border border-lavanda-borda bg-lavanda-suave">
        {hasPhoto ? (
          <img
            src={photoUrl}
            alt={SITE_CONFIG.consultant.photoAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full origin-top scale-[1.12] object-cover object-[24%_0%]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center px-8 text-center">
            <svg
              viewBox="0 0 360 440"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMid slice"
            >
              <path
                d="M40 365C105 315 255 315 320 365"
                stroke="#7550D8"
                strokeOpacity="0.2"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle
                cx="180"
                cy="184"
                r="86"
                fill="#FFFFFF"
                fillOpacity="0.58"
                stroke="#A99AFF"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
              {/* Silhueta editorial minimalista de retrato */}
              <circle cx="180" cy="166" r="24" stroke="#7550D8" strokeWidth="1.75" />
              <path
                d="M134 236C141 210 158 199 180 199C202 199 219 210 226 236"
                stroke="#7550D8"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M276 96C276 105 279 108 288 108C279 108 276 111 276 120C276 111 273 108 264 108C273 108 276 105 276 96Z"
                fill="#C7ED70"
              />
            </svg>

            <div className="relative z-10 mt-44 max-w-[230px]">
              <p className="text-[14px] font-semibold text-roxo">Espaço para sua foto</p>
              <p className="mt-1 text-[13px] text-tinta-suave">[COLOCAR AQUI]</p>
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-[12.5px] text-tinta-sutil">
        {hasPhoto
          ? SITE_CONFIG.consultant.name
          : 'Troque esta área pela sua foto em src/config/siteConfig.ts'}
      </figcaption>
    </figure>
  );
}
