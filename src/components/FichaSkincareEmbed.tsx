import { useCallback, useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { LEGAL_DISCLAIMER, SITE_CONFIG } from '../config/siteConfig';

interface FichaSkincareEmbedProps {
  onOpenPrivacy: () => void;
}

const MIN_FRAME_HEIGHT = 480;

const FICHA_THEME_CSS = `
  :root,
  :root[data-theme="light"],
  :root[data-theme="dark"] {
    --bg: #F7F5FF;
    --card: #FFFFFF;
    --ink: #1E1438;
    --mut: #5A5075;
    --acc: #7550D8;
    --acc2: #ECE7FF;
    --line: #DDD5FA;
    --ok: #FFFFFF;
    color-scheme: light;
    padding-top: 0;
    padding-bottom: 0;
  }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]),
    :root[data-theme="light"] {
      --bg: #F7F5FF;
      --card: #FFFFFF;
      --ink: #1E1438;
      --mut: #5A5075;
      --acc: #7550D8;
      --acc2: #ECE7FF;
      --line: #DDD5FA;
      --ok: #FFFFFF;
    }
  }
  html, body {
    overflow: hidden;
    height: auto;
    min-height: 0;
    background: var(--bg);
    color: var(--ink);
    font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .wrap {
    max-width: 720px;
    margin: 0 auto;
    padding: 28px 18px 36px;
  }
  @media (min-width: 600px) {
    .wrap {
      padding: 36px 32px 44px;
    }
  }
  h1 {
    font-family: "Fraunces", Georgia, serif;
    font-weight: 600;
    font-size: 30px;
    letter-spacing: -0.02em;
    color: var(--ink);
  }
  h1 b {
    color: var(--acc);
    font-weight: 600;
  }
  .sub {
    color: var(--mut);
    font-size: 15px;
  }
  .aviso {
    background: #FFFFFF;
    border: 1px solid var(--line);
    border-radius: 14px;
    color: var(--ink);
    line-height: 1.55;
  }
  .bar {
    position: static;
    background: transparent;
    padding: 4px 0 14px;
  }
  .bar div {
    height: 7px;
    background: var(--line);
    border-radius: 999px;
  }
  .bar i {
    background: var(--acc);
    border-radius: 999px;
  }
  .bar span {
    display: inline-block;
    margin-top: 6px;
    font-size: 12.5px;
    font-weight: 600;
    color: #3155D9;
    font-variant-numeric: tabular-nums;
  }
  .card {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 20px;
    margin-bottom: 16px;
  }
  @media (min-width: 600px) {
    .card {
      padding: 24px 26px;
    }
  }
  .card h2 {
    font-family: "Fraunces", Georgia, serif;
    font-weight: 600;
    font-size: 21px;
    letter-spacing: -0.015em;
    color: var(--acc);
    margin: 0 0 16px;
  }
  .q:last-child {
    margin-bottom: 2px;
  }
  .q label.t {
    font-size: 14.5px;
    line-height: 1.45;
    color: var(--ink);
    margin-bottom: 9px;
  }
  .q small {
    color: var(--mut);
    font-size: 13px;
  }
  .chip {
    min-height: 40px;
    border: 1px solid var(--line);
    background: var(--bg);
    color: var(--ink);
    border-radius: 999px;
    padding: 8px 15px;
    font-size: 13.5px;
    line-height: 1.3;
    transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
  }
  .chip:hover {
    border-color: var(--acc);
  }
  .chip.on {
    background: var(--acc);
    border-color: var(--acc);
    color: var(--ok);
    font-weight: 600;
  }
  input[type=text], input[type=number], textarea {
    background: var(--bg);
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 11px 14px;
    font-size: 14.5px;
    color: var(--ink);
    transition: border-color 150ms ease, background-color 150ms ease;
  }
  input[type=text]:focus, input[type=number]:focus, textarea:focus {
    background: #FFFFFF;
    border-color: var(--acc);
  }
  .chip:focus-visible, input:focus-visible, textarea:focus-visible, .btn:focus-visible {
    outline: 2px solid #3155D9;
    outline-offset: 2px;
  }
  .btn {
    min-height: 46px;
    background: #C7ED70;
    color: #1E1438;
    border-radius: 999px;
    padding: 12px 24px;
    font-size: 14.5px;
    font-weight: 600;
    transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, transform 150ms ease;
  }
  .btn:hover {
    background: #B6DF58;
  }
  .btn:active {
    transform: scale(0.985);
  }
  .btn.alt {
    background: #FFFFFF;
    color: #3155D9;
    border: 1px solid #3155D9;
  }
  .btn.alt:hover {
    background: #3155D9;
    color: #FFFFFF;
  }
  #wa {
    background: #7550D8;
    color: #FFFFFF;
    border: 1px solid #7550D8;
  }
  #wa:hover {
    background: #5E3BC0;
    border-color: #5E3BC0;
    color: #FFFFFF;
  }
  pre {
    background: var(--bg);
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 16px;
    font-size: 13.5px;
    line-height: 1.6;
    color: var(--ink);
  }
  .hint {
    color: var(--mut);
    line-height: 1.55;
  }
`;

export function FichaSkincareEmbed({ onOpenPrivacy }: FichaSkincareEmbedProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const applyHeight = useCallback((rawHeight: number) => {
    const iframe = iframeRef.current;
    if (!iframe || !Number.isFinite(rawHeight)) return;
    const nextHeight = Math.max(MIN_FRAME_HEIGHT, Math.ceil(rawHeight) + 4);
    const currentHeight = Number.parseInt(iframe.style.height || '0', 10);
    if (Math.abs(nextHeight - currentHeight) > 1) {
      iframe.style.height = `${nextHeight}px`;
    }
  }, []);

  const syncIframeHeight = useCallback(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    try {
      const doc = iframe.contentDocument;
      if (!doc || !doc.body || !doc.documentElement) return;

      // Impede barras de rolagem internas e loops de crescimento por min-height: 100vh
      doc.documentElement.style.overflow = 'hidden';
      doc.documentElement.style.height = 'auto';
      doc.documentElement.style.minHeight = '0';
      doc.body.style.overflow = 'hidden';
      doc.body.style.height = 'auto';
      doc.body.style.minHeight = '0';

      const bodyStyles = iframe.contentWindow?.getComputedStyle(doc.body);
      const marginTop = bodyStyles ? Number.parseFloat(bodyStyles.marginTop) || 0 : 0;
      const marginBottom = bodyStyles ? Number.parseFloat(bodyStyles.marginBottom) || 0 : 0;

      const measured = Math.max(
        doc.body.getBoundingClientRect().height + marginTop + marginBottom,
        doc.body.scrollHeight + marginTop + marginBottom
      );

      applyHeight(measured);
    } catch {
      // Caso o conteúdo seja de outra origem no futuro, o ajuste segue via postMessage
    }
  }, [applyHeight]);

  const enhanceEmbeddedDocument = useCallback(
    (doc: Document) => {
      doc.documentElement.setAttribute('data-theme', 'light');

      if (!doc.getElementById('dermooh-fonts')) {
        const fontLink = doc.createElement('link');
        fontLink.id = 'dermooh-fonts';
        fontLink.rel = 'stylesheet';
        fontLink.href =
          'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Plus+Jakarta+Sans:wght@400;600&display=swap';
        doc.head.appendChild(fontLink);
      }

      if (!doc.getElementById('dermooh-theme-override')) {
        const styleEl = doc.createElement('style');
        styleEl.id = 'dermooh-theme-override';
        styleEl.textContent = FICHA_THEME_CSS;
        doc.head.appendChild(styleEl);
      }

      const brandAccent = doc.querySelector('h1 b');
      if (brandAccent && brandAccent.textContent?.trim() === 'OH') {
        brandAccent.textContent = 'ÔH';
      }

      // Garante que o botão "Enviar por WhatsApp" direcione para o número oficial da DERMOÔH
      const waButton = doc.getElementById('wa');
      const outEl = doc.getElementById('out');
      const digits = SITE_CONFIG.contact.whatsappDigits.replace(/\D/g, '');
      if (waButton && outEl && digits.length >= 10) {
        waButton.onclick = (event) => {
          event.preventDefault();
          const summaryText = outEl.textContent || '';
          const link = doc.createElement('a');
          link.href = `https://wa.me/${digits}?text=${encodeURIComponent(summaryText)}`;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          doc.body.appendChild(link);
          link.click();
          doc.body.removeChild(link);
        };
      }

      // Recalcula a altura imediatamente após gerar o resumo
      const goButton = doc.getElementById('go');
      if (goButton && !goButton.dataset.dermoohBound) {
        goButton.dataset.dermoohBound = '1';
        goButton.addEventListener('click', () => {
          window.requestAnimationFrame(() => syncIframeHeight());
          window.setTimeout(() => syncIframeHeight(), 80);
        });
      }
    },
    [syncIframeHeight]
  );

  const handleLoad = useCallback(() => {
    setHasError(false);
    cleanupRef.current?.();
    cleanupRef.current = null;

    const iframe = iframeRef.current;
    try {
      const doc = iframe?.contentDocument;
      if (doc?.head && doc.body) {
        enhanceEmbeddedDocument(doc);
      }
    } catch {
      // Ignora caso seja origem externa
    }

    syncIframeHeight();
    setIsReady(true);
    const rafId = window.requestAnimationFrame(syncIframeHeight);
    const delayedId = window.setTimeout(syncIframeHeight, 300);

    const disposers: Array<() => void> = [
      () => window.cancelAnimationFrame(rafId),
      () => window.clearTimeout(delayedId),
    ];

    try {
      const doc = iframe?.contentDocument;
      if (doc?.body) {
        if (typeof ResizeObserver !== 'undefined') {
          const resizeObserver = new ResizeObserver(() => syncIframeHeight());
          resizeObserver.observe(doc.body);
          disposers.push(() => resizeObserver.disconnect());
        }

        if (typeof MutationObserver !== 'undefined') {
          const mutationObserver = new MutationObserver(() => syncIframeHeight());
          mutationObserver.observe(doc.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class', 'style', 'hidden', 'open', 'aria-hidden'],
          });
          disposers.push(() => mutationObserver.disconnect());
        }

        if (doc.fonts?.ready) {
          doc.fonts.ready.then(() => syncIframeHeight()).catch(() => {});
        }
      }
    } catch {
      // Ignora caso seja origem externa
    }

    cleanupRef.current = () => {
      disposers.forEach((dispose) => dispose());
    };
  }, [enhanceEmbeddedDocument, syncIframeHeight]);

  useEffect(() => {
    const iframe = iframeRef.current;
    try {
      if (iframe?.contentDocument?.readyState === 'complete' && iframe.contentDocument.body?.children.length) {
        handleLoad();
      }
    } catch {
      // Ignora caso seja origem externa
    }

    const fallbackTimer = window.setTimeout(() => setIsReady(true), 600);
    const handleWindowResize = () => syncIframeHeight();
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data as { type?: string; height?: number } | null;
      if (data?.type === 'dermooh-ficha-height' && typeof data.height === 'number') {
        applyHeight(data.height);
      }
    };

    window.addEventListener('resize', handleWindowResize);
    window.addEventListener('message', handleMessage);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('resize', handleWindowResize);
      window.removeEventListener('message', handleMessage);
      cleanupRef.current?.();
    };
  }, [applyHeight, handleLoad, syncIframeHeight]);

  return (
    <section
      id="ficha"
      aria-labelledby="ficha-titulo"
      className="relative overflow-hidden bg-lavanda-suave py-20 sm:py-28"
    >
      {/* Traço orgânico discreto ao fundo */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-full opacity-55"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0H1440V84C1180 148 920 26 620 96C380 152 170 118 0 64V0Z"
          fill="#F7F5FF"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Cabeçalho centralizado */}
        <div className="mx-auto max-w-[660px] text-center">
          <p className="text-[13px] font-semibold text-azul">
            Ficha de skincare · Primeiro passo
          </p>
          <h2
            id="ficha-titulo"
            className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-roxo text-balance"
          >
            Conte sobre a sua pele e a sua rotina atual
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-tinta-suave text-balance">
            Reserve alguns minutos tranquilos para responder. Quanto mais fiel ao seu dia a dia,
            mais clara e personalizada será a orientação cosmética.
          </p>
        </div>

        {/* Aviso legal obrigatório próximo à ficha */}
        <div className="mx-auto mt-8 max-w-[720px] rounded-2xl border border-lavanda-borda bg-white/85 px-5 py-3.5 text-center text-[13.5px] leading-relaxed text-tinta">
          <span className="font-semibold text-roxo">Aviso importante: </span>
          {LEGAL_DISCLAIMER}
        </div>

        {/*
          =====================================================================
          BLOCO DE HTML PERSONALIZADO — FICHA DE SKINCARE
          Arquivo incorporado: /public/assets/aistudio/ficha-dermooh-arquivo__1__5bbd87a0.html
          Origem original: file:///C:/Users/isabe/Downloads/ficha-dermooh-arquivo.html
          Largura máxima de 720px, centralizado e sem rolagem interna.
          =====================================================================
        */}
        <div
          className="mx-auto mt-6 w-full max-w-[720px] overflow-hidden rounded-3xl border border-lavanda-borda bg-branco-frio shadow-[0_24px_60px_-34px_rgba(61,33,133,0.22)]"
          data-custom-html-source={SITE_CONFIG.ficha.sourceCommentPath}
        >
          {!hasError ? (
            <iframe
              ref={iframeRef}
              src={SITE_CONFIG.ficha.embedSrc}
              title="Ficha de skincare personalizada da DERMOÔH"
              scrolling="no"
              onLoad={handleLoad}
              onError={() => {
                setHasError(true);
                setIsReady(true);
              }}
              className={`ficha-iframe transition-opacity duration-200 ${
                isReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : (
            <div className="px-6 py-14 text-center sm:px-10">
              <h3 className="text-xl font-semibold text-roxo">
                Não foi possível carregar a ficha incorporada
              </h3>
              <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-tinta-suave">
                Verifique se o arquivo da ficha está disponível ou entre em contato diretamente
                pelos canais abaixo.
              </p>
              <a
                href="#contato"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-lima px-6 py-2.5 text-sm font-semibold text-tinta transition-colors duration-150 hover:bg-lima-hover"
              >
                Ir para contato
              </a>
            </div>
          )}
        </div>

        {/* Nota breve de privacidade / LGPD */}
        <div className="mx-auto mt-6 flex max-w-[720px] flex-col items-start gap-3 px-2 text-[13.5px] leading-relaxed text-tinta-suave sm:flex-row sm:items-center sm:gap-4">
          <ShieldCheck
            className="h-5 w-5 shrink-0 text-azul"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold text-tinta">Privacidade e LGPD:</strong> os dados
            preenchidos na ficha são utilizados exclusivamente para a análise cosmética e montagem
            da sua consultoria na DERMOÔH, sem compartilhamento indevido. Você pode solicitar
            acesso, correção ou exclusão a qualquer momento.{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="font-semibold text-azul underline decoration-azul/40 underline-offset-4 transition-colors duration-150 hover:text-azul-escuro hover:decoration-azul-escuro"
            >
              Ler política de privacidade
            </button>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
