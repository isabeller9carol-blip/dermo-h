import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DISCLAIMER, SITE_CONFIG } from '../config/siteConfig';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-roxo-escuro/55 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-lavanda-borda bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-lavanda-borda px-6 py-5 sm:px-8">
          <div>
            <h2
              id="privacy-modal-title"
              className="text-2xl font-semibold tracking-tight text-roxo"
            >
              Política de Privacidade
            </h2>
            <p className="mt-1 text-[13px] text-tinta-sutil">
              Última atualização: {SITE_CONFIG.privacy.lastUpdated}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar política de privacidade"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-lavanda-borda text-tinta transition-colors duration-150 hover:border-roxo hover:text-roxo"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto px-6 py-6 text-[14.5px] leading-[1.7] text-tinta-suave sm:px-8">
          <p>
            A <strong className="font-semibold text-tinta">{SITE_CONFIG.brand.name}</strong> respeita
            a sua privacidade e realiza o uso de dados pessoais em conformidade com a Lei Geral de
            Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).
          </p>

          <div>
            <h3 className="font-sans text-[15px] font-semibold text-tinta">
              1. Responsável pelos dados
            </h3>
            <p className="mt-1">
              Controlador(a): {SITE_CONFIG.privacy.controllerName} · Documento:{' '}
              {SITE_CONFIG.privacy.documentId} · E-mail de contato: {SITE_CONFIG.contact.email}.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-[15px] font-semibold text-tinta">
              2. Quais informações são coletadas
            </h3>
            <p className="mt-1">
              Coletamos apenas os dados que você fornece voluntariamente ao preencher a ficha de
              skincare ou ao entrar em contato pelos nossos canais oficiais (como nome, dados de
              contato, hábitos de cuidado, percepções sobre a pele, produtos utilizados e objetivos
              cosméticos).
            </p>
          </div>

          <div>
            <h3 className="font-sans text-[15px] font-semibold text-tinta">
              3. Finalidade do uso
            </h3>
            <p className="mt-1">
              As informações são usadas exclusivamente para avaliar seu perfil cosmético, elaborar a
              rotina de skincare personalizada, responder às suas dúvidas e, quando contratado,
              realizar o acompanhamento opcional. Seus dados não são vendidos nem compartilhados com
              terceiros para fins publicitários.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-[15px] font-semibold text-tinta">
              4. Armazenamento e segurança
            </h3>
            <p className="mt-1">
              Os dados são mantidos pelo tempo necessário para a prestação da consultoria e
              cumprimento de eventuais obrigações legais, adotando cuidados razoáveis para evitar
              acesso não autorizado, perda ou divulgação indevida.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-[15px] font-semibold text-tinta">
              5. Seus direitos como titular
            </h3>
            <p className="mt-1">
              Você pode solicitar, a qualquer momento, a confirmação de uso dos seus dados, o
              acesso, a correção de informações incompletas ou a exclusão dos registros, entrando em
              contato pelo e-mail {SITE_CONFIG.contact.email} ou pelo WhatsApp{' '}
              {SITE_CONFIG.contact.whatsappDisplay}.
            </p>
          </div>

          <div className="rounded-2xl border border-lavanda-borda bg-branco-frio px-4 py-3 text-[13.5px] text-tinta">
            {LEGAL_DISCLAIMER}
          </div>
        </div>

        <div className="flex justify-end border-t border-lavanda-borda px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-lima px-6 py-2 text-sm font-semibold text-tinta transition-colors duration-150 hover:bg-lima-hover"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
