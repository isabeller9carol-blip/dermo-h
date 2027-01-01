
import { ShieldCheck, Check, Sparkles } from 'lucide-react';
import { LEGAL_DISCLAIMER } from '../config/siteConfig';

interface FichaSkincareEmbedProps {
  onOpenPrivacy: () => void;
}

const BASIC_URL = 'https://pay.kiwify.com.br/CXMT5uB';
const ESSENCIAL_URL = 'https://pay.kiwify.com.br/pAVgNjp';

const plans = [
  {
    name: 'DERMOÔH BASIC',
    price: 'R$ 29,00',
    description: 'O essencial para começar a cuidar da sua pele com orientação.',
    features: [
      'Análise das necessidades cosméticas da pele',
      'Rotina de skincare personalizada',
      'Orientações sobre ordem e aplicação dos produtos',
      'Esclarecimento de dúvidas iniciais',
      'Links de lojas e sites confiáveis para compra',
    ],
    button: 'QUERO MINHA BASIC',
    url: BASIC_URL,
    featured: false,
  },
  {
    name: 'DERMOÔH ESSENCIAL',
    price: 'R$ 79,90',
    description: 'Uma experiência mais completa, com suporte e acompanhamento individual.',
    features: [
      'Análise personalizada das necessidades da pele',
      'Rotina de skincare individualizada',
      'Orientações sobre produtos, ativos e aplicação',
      'Links de lojas e sites confiáveis para compra',
      'Suporte ampliado para esclarecimento de dúvidas',
      'Acompanhamento individual por 30 dias',
    ],
    button: 'QUERO MINHA ESSENCIAL',
    url: ESSENCIAL_URL,
    featured: true,
  },
];

export function FichaSkincareEmbed({ onOpenPrivacy }: FichaSkincareEmbedProps) {
  return (
    <section
      id="ficha"
      aria-labelledby="ficha-titulo"
      className="relative overflow-hidden bg-lavanda-suave py-20 sm:py-28"
    >
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-full opacity-55"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0H1440V84C1180 148 920 26 620 96C380 152 170 118 0 64V0Z"
          fill="#F7F5FF"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-semibold text-azul">
            Consultoria de dermocosméticos · DERMOÔH
          </p>

          <h2
            id="ficha-titulo"
            className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-roxo text-balance"
          >
            Sua pele merece um cuidado pensado para ela.
          </h2>

          <p className="mt-4 text-[16px] leading-[1.65] text-tinta-suave text-balance">
            Escolha a modalidade de consultoria ideal para você. Receba uma rotina
            personalizada, orientações sobre dermocosméticos e indicações de onde
            encontrar os produtos com segurança.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-[900px] grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-3xl border bg-white p-7 shadow-[0_24px_60px_-34px_rgba(61,33,133,0.22)] sm:p-8 ${
                plan.featured
                  ? 'border-roxo ring-2 ring-roxo/15'
                  : 'border-lavanda-borda'
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-lima px-5 py-1.5 text-xs font-bold text-tinta">
                  EXPERIÊNCIA COMPLETA
                </span>
              )}

              <div className="flex items-center gap-2">
                {plan.featured && (
                  <Sparkles className="h-5 w-5 text-roxo" aria-hidden="true" />
                )}
                <h3 className="text-xl font-bold tracking-tight text-roxo">
                  {plan.name}
                </h3>
              </div>

              <p className="mt-3 min-h-[48px] text-sm leading-relaxed text-tinta-suave">
                {plan.description}
              </p>

              <p className="mt-6 text-4xl font-bold tracking-tight text-roxo">
                {plan.price}
              </p>

              <div className="my-7 h-px bg-lavanda-borda" />

              <p className="mb-4 text-sm font-semibold text-tinta">
                O que está incluído:
              </p>

              <ul className="flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-azul"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-tinta-suave">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-9 inline-flex min-h-[52px] w-full items-center justify-center rounded-full px-5 py-3 text-center text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 ${
                  plan.featured
                    ? 'bg-roxo text-white hover:bg-azul'
                    : 'bg-lima text-tinta hover:bg-lima-hover'
                }`}
              >
                {plan.button}
              </a>

              <p className="mt-3 text-center text-xs text-tinta-suave">
                Pagamento realizado com segurança pela Kiwify.
              </p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-9 max-w-[760px] rounded-2xl border border-lavanda-borda bg-white/85 px-5 py-4 text-center text-[13.5px] leading-relaxed text-tinta">
          <span className="font-semibold text-roxo">Aviso importante: </span>
          {LEGAL_DISCLAIMER}
        </div>

        <div className="mx-auto mt-6 flex max-w-[760px] flex-col items-start gap-3 px-2 text-[13.5px] leading-relaxed text-tinta-suave sm:flex-row sm:items-center sm:gap-4">
          <ShieldCheck
            className="h-5 w-5 shrink-0 text-azul"
            strokeWidth={1.75}
            aria-hidden="true"
          />

          <p>
            <strong className="font-semibold text-tinta">
              Privacidade e LGPD:
            </strong>{' '}
            suas informações são tratadas para a condução da consultoria, conforme
            nossa Política de Privacidade. Você pode solicitar acesso, correção ou
            exclusão dos seus dados.{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="font-semibold text-azul underline decoration-azul/40 underline-offset-4 transition-colors hover:text-azul-escuro"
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
