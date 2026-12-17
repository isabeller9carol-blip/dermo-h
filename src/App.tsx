import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Droplets,
  FlaskConical,
  Instagram,
  ListChecks,
  MessageCircle,
  Wallet,
} from 'lucide-react';
import {
  AUDIENCE_PROFILES,
  BENEFITS,
  HOW_IT_WORKS_STEPS,
  LEGAL_DISCLAIMER,
  NAV_LINKS,
  SITE_CONFIG,
  getInstagramHref,
  getWhatsAppHref,
  type BenefitItem,
} from './config/siteConfig';
import { BrandMark } from './components/BrandMark';
import { ConcernsShowcase } from './components/ConcernsShowcase';
import { ConsultantPhoto } from './components/ConsultantPhoto';
import { FaqAccordion } from './components/FaqAccordion';
import { FichaSkincareEmbed } from './components/FichaSkincareEmbed';
import { Header } from './components/Header';
import { HeroArtwork } from './components/HeroArtwork';
import { PrivacyModal } from './components/PrivacyModal';

function BenefitIcon({ id }: { id: BenefitItem['id'] }) {
  const props = {
    className: 'h-5 w-5 text-azul',
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'produtos':
      return <Droplets {...props} />;
    case 'uso':
      return <ListChecks {...props} />;
    case 'ativos':
      return <FlaskConical {...props} />;
    case 'economia':
      return <Wallet {...props} />;
  }
}

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [contactNotice, setContactNotice] = useState<'whatsapp' | 'instagram' | null>(null);

  const whatsappHref = getWhatsAppHref();
  const instagramProfiles = SITE_CONFIG.contact.instagramHandles.map((entry) => {
    const clean = entry.handle.replace(/^@+/, '').trim();
    return {
      raw: entry.handle,
      label: `@${clean}`,
      href: getInstagramHref(entry.handle, entry.url),
    };
  });
  const instagramSummary = instagramProfiles.map((profile) => profile.label).join(' · ');

  return (
    <div className="min-h-screen bg-branco-frio text-tinta">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-lima focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-tinta"
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        {/* 1. INÍCIO */}
        <section
          id="inicio"
          aria-labelledby="hero-titulo"
          className="bg-branco-frio pt-10 pb-18 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-[13.5px] font-semibold text-azul">
                Consultoria de dermocosméticos
                <span aria-hidden="true" className="mx-2 text-lavanda">
                  ·
                </span>
                Atendimento online
              </p>

              <h1
                id="hero-titulo"
                className="mt-5 text-[clamp(2.25rem,4.1vw,3.65rem)] font-semibold leading-[1.09] tracking-[-0.025em] text-tinta text-balance"
              >
                Uma rotina de skincare{' '}
                <span className="font-normal italic text-roxo">personalizada</span> para a sua
                pele e o seu ritmo.
              </h1>

              <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.68] text-tinta-suave sm:text-[17px]">
                Na DERMOÔH, a ciência dos dermocosméticos fica clara e prática. Você recebe
                orientação individual sobre produtos, ativos e ordem de uso para cuidar da pele com
                leveza, sem excessos e sem parecer uma clínica médica.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  href="#ficha"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-lima px-7 py-3 text-[15px] font-semibold text-tinta whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-lima-hover active:scale-[0.985]"
                >
                  <span>Quero minha consultoria</span>
                  <ArrowDownRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href="#como-funciona"
                  className="inline-flex min-h-[44px] items-center text-[14.5px] font-semibold text-azul underline decoration-azul/35 underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-azul-escuro hover:decoration-azul-escuro"
                >
                  Entender como funciona
                </a>
              </div>

              <p className="mt-10 border-t border-lavanda-borda pt-5 text-[13px] leading-relaxed text-tinta-sutil">
                Ciência acessível
                <span aria-hidden="true" className="mx-2 text-lavanda">
                  ·
                </span>
                Orientação cosmética individual
                <span aria-hidden="true" className="mx-2 text-lavanda">
                  ·
                </span>
                Sem excesso de etapas
              </p>
            </div>

            <div className="lg:col-span-6">
              <HeroArtwork />
            </div>
          </div>
        </section>

        {/* 2. SOBRE A DERMOÔH */}
        <section
          id="sobre"
          aria-labelledby="sobre-titulo"
          className="border-y border-lavanda-borda/70 bg-white py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
            <div className="mx-auto w-full max-w-[400px] lg:sticky lg:top-24 lg:col-span-5 lg:max-w-none">
              <ConsultantPhoto />
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-[13.5px] font-semibold text-azul">Sobre a DERMOÔH</p>
              <h2
                id="sobre-titulo"
                className="mt-3 text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-roxo text-balance"
              >
                Ciência descomplicada e escolhas que cabem na rotina real
              </h2>

              <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-tinta-suave">
                Escolher um bom dermocosmético não deveria depender de tentativa e erro nem de
                prateleiras cheias. A DERMOÔH nasceu para aproximar você do cuidado com a pele de um
                jeito acolhedor, transparente e informativo — traduzindo rótulos, ativos e texturas
                em orientações simples de aplicar todos os dias.
              </p>

              <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.72] text-tinta-suave">
                Cada pele tem seu momento, suas preferências e sua rotina. Por isso, o foco aqui é
                escutar com atenção e montar um caminho cosmético possível de manter com prazer.
              </p>

              <div className="mt-9 border-t border-lavanda-borda pt-7">
                <p className="text-[13px] font-semibold text-roxo">Quem está por trás</p>
                <h3 className="mt-1.5 font-sans text-[18px] font-semibold text-tinta">
                  {SITE_CONFIG.consultant.name}
                </h3>
                <p className="mt-0.5 text-[14px] text-tinta-sutil">
                  {SITE_CONFIG.consultant.role}
                </p>

                <div className="mt-4 space-y-3.5 text-[15px] leading-[1.72] text-tinta-suave">
                  {SITE_CONFIG.consultant.bioParagraphs.map((item, index) => {
                    const isEmphasis = 'emphasis' in item && item.emphasis;
                    const isClosing = 'closing' in item && item.closing;
                    const highlightBrand = 'highlightBrand' in item && item.highlightBrand;

                    const content = highlightBrand
                      ? item.text.split('DERMOÔH').map((part, partIndex, arr) =>
                          partIndex < arr.length - 1 ? (
                            <span key={partIndex}>
                              {part}
                              <strong className="font-semibold text-tinta">DERMOÔH</strong>
                            </span>
                          ) : (
                            part
                          )
                        )
                      : item.text;

                    if (isClosing) {
                      return (
                        <p
                          key={index}
                          className="max-w-[58ch] pt-2 font-display text-[1.15rem] font-normal italic leading-snug text-roxo"
                        >
                          {content}
                        </p>
                      );
                    }

                    return (
                      <p
                        key={index}
                        className={`max-w-[62ch] ${
                          isEmphasis ? 'pt-2 font-semibold text-tinta' : ''
                        }`}
                      >
                        {content}
                      </p>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. COMO FUNCIONA */}
        <section
          id="como-funciona"
          aria-labelledby="como-funciona-titulo"
          className="bg-lavanda-suave py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[600px]">
                <p className="text-[13.5px] font-semibold text-azul">Como funciona</p>
                <h2
                  id="como-funciona-titulo"
                  className="mt-3 text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-roxo text-balance"
                >
                  Quatro passos simples até a sua nova rotina
                </h2>
              </div>
              <p className="max-w-[42ch] text-[15.5px] leading-[1.65] text-tinta-suave">
                Um processo organizado, leve e feito no seu tempo, do primeiro contato até as
                orientações finais.
              </p>
            </div>

            <ol className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="flex flex-col border-t-2 border-roxo/25 pt-6 transition-colors duration-150 hover:border-roxo"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-[2rem] font-semibold leading-none text-roxo tabular-nums">
                      {step.number}.
                    </span>
                    <span className="text-[12.5px] text-tinta-sutil">{step.detail}</span>
                  </div>
                  <h3 className="mt-5 font-sans text-[18px] font-semibold leading-snug text-tinta">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.68] text-tinta-suave">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. O QUE VOCÊ RECEBE */}
        <section
          id="o-que-recebe"
          aria-labelledby="o-que-recebe-titulo"
          className="bg-branco-frio py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
            <div className="max-w-[620px]">
              <p className="text-[13.5px] font-semibold text-azul">O que você recebe</p>
              <h2
                id="o-que-recebe-titulo"
                className="mt-3 text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-roxo text-balance"
              >
                Clareza para cuidar da pele hoje e escolher melhor sempre
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {BENEFITS.map((benefit) => {
                const spanClass = benefit.featured ? 'lg:col-span-7' : 'lg:col-span-5';
                return (
                  <article
                    key={benefit.id}
                    className={`flex flex-col justify-between rounded-3xl border border-lavanda-borda bg-white p-7 transition-transform duration-200 hover:-translate-y-0.5 sm:p-9 ${spanClass}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[13px] font-semibold text-azul">
                          {benefit.kicker}
                        </span>
                        <BenefitIcon id={benefit.id} />
                      </div>
                      <h3 className="mt-5 font-display text-[1.45rem] font-semibold leading-snug tracking-[-0.015em] text-tinta text-balance">
                        {benefit.title}
                      </h3>
                      <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.7] text-tinta-suave">
                        {benefit.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-8 text-[13.5px] leading-relaxed text-tinta-sutil">
              <span className="font-semibold text-tinta">Prazo para análise:</span>{' '}
              {SITE_CONFIG.ficha.turnaroundAndPriceNote}
            </p>
          </div>
        </section>

        {/* 5. PARA QUEM É (Seção de destaque em Roxo intenso) */}
        <section
          id="para-quem-e"
          aria-labelledby="para-quem-e-titulo"
          className="relative overflow-hidden bg-roxo-medio py-20 text-white sm:py-28"
        >
          <svg
            viewBox="0 0 1200 600"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-[420px] w-[620px] opacity-20"
          >
            <path
              d="M120 480C220 260 480 120 820 140C980 150 1100 220 1160 320"
              stroke="#C7ED70"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="920" cy="420" r="170" stroke="#A99AFF" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[13.5px] font-semibold text-lima">Para quem é</p>
              <h2
                id="para-quem-e-titulo"
                className="mt-3 text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.14] tracking-[-0.015em] text-white text-balance"
              >
                Feita para quem busca autonomia e cuidado sem complicação
              </h2>

              <ul className="mt-10 space-y-7">
                {AUDIENCE_PROFILES.map((profile) => (
                  <li key={profile.number} className="border-t border-white/18 pt-5">
                    <p className="text-xs font-semibold text-lima tabular-nums">
                      {profile.number}.
                    </p>
                    <h3 className="mt-2 font-sans text-[17.5px] font-semibold tracking-[0.005em] text-white">
                      {profile.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.68] text-white/90">
                      {profile.description}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <a
                  href="#ficha"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-lima px-6 py-2.5 text-[14.5px] font-semibold text-tinta whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-lima-hover focus-visible:outline-lima"
                >
                  Preencher minha ficha
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConcernsShowcase />
            </div>
          </div>
        </section>

        {/* 6. FICHA DE SKINCARE */}
        <FichaSkincareEmbed onOpenPrivacy={() => setPrivacyOpen(true)} />

        {/* 7. PERGUNTAS FREQUENTES */}
        <section
          id="duvidas"
          aria-labelledby="duvidas-titulo"
          className="bg-branco-frio py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-[13.5px] font-semibold text-azul">Perguntas frequentes</p>
              <h2
                id="duvidas-titulo"
                className="mt-3 text-[clamp(1.85rem,3vw,2.45rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-roxo text-balance"
              >
                Dúvidas comuns antes de começar
              </h2>
              <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.68] text-tinta-suave">
                Se a sua pergunta não estiver aqui, fique à vontade para enviar uma mensagem pelos
                canais de contato logo abaixo.
              </p>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* 8. CONTATO */}
        <section
          id="contato"
          aria-labelledby="contato-titulo"
          className="border-t border-lavanda-borda/70 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-[13.5px] font-semibold text-azul">Contato</p>
                <h2
                  id="contato-titulo"
                  className="mt-3 text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-roxo text-balance"
                >
                  Fale diretamente com a DERMOÔH
                </h2>
                <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.68] text-tinta-suave">
                  Tem alguma dúvida sobre a consultoria ou quer acompanhar conteúdos de cuidado com
                  a pele? Escolha o canal mais prático para você.
                </p>
                <p className="mt-6 text-[13.5px] text-tinta-sutil">
                  <span className="font-semibold text-tinta">Atendimento:</span>{' '}
                  {SITE_CONFIG.contact.hours}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                {/* WhatsApp */}
                <div className="flex flex-col justify-between rounded-3xl border border-lavanda-borda bg-branco-frio p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[13px] font-semibold text-roxo">WhatsApp</span>
                      <MessageCircle
                        className="h-5 w-5 text-roxo"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-4 text-[17px] font-semibold text-tinta break-words">
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-tinta-suave">
                      Tire dúvidas sobre a consultoria, prazos e orientações iniciais.
                    </p>
                  </div>

                  <div className="mt-7">
                    {whatsappHref ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-lima px-6 py-2.5 text-[14.5px] font-semibold text-tinta whitespace-nowrap transition-colors duration-150 hover:bg-lima-hover"
                      >
                        <span>Conversar no WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setContactNotice('whatsapp')}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-lima px-6 py-2.5 text-[14.5px] font-semibold text-tinta whitespace-nowrap transition-colors duration-150 hover:bg-lima-hover"
                      >
                        <span>Conversar no WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </button>
                    )}

                    {contactNotice === 'whatsapp' && !whatsappHref && (
                      <p
                        role="status"
                        className="mt-3 text-[12.5px] leading-relaxed text-azul-escuro"
                      >
                        Número ainda não configurado. Atualize{' '}
                        <strong className="font-semibold">whatsappDigits</strong> em{' '}
                        <strong className="font-semibold">src/config/siteConfig.ts</strong> para
                        ativar o link.
                      </p>
                    )}
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex flex-col justify-between rounded-3xl border border-lavanda-borda bg-branco-frio p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[13px] font-semibold text-azul">Instagram</span>
                      <Instagram
                        className="h-5 w-5 text-azul"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-4 text-[17px] font-semibold text-tinta break-words">
                      {instagramSummary}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-tinta-suave">
                      Acompanhe novidades, dicas cosméticas acessíveis e bastidores da marca.
                    </p>
                  </div>

                  <div className="mt-7 flex flex-col gap-2.5">
                    {instagramProfiles.map((profile) =>
                      profile.href ? (
                        <a
                          key={profile.raw}
                          href={profile.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-azul bg-white px-6 py-2 text-[14.5px] font-semibold text-azul whitespace-nowrap transition-colors duration-150 hover:bg-azul hover:text-white"
                        >
                          <span>Visitar {profile.label}</span>
                          <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          key={profile.raw}
                          type="button"
                          onClick={() => setContactNotice('instagram')}
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-azul bg-white px-6 py-2 text-[14.5px] font-semibold text-azul whitespace-nowrap transition-colors duration-150 hover:bg-azul hover:text-white"
                        >
                          <span>Visitar {profile.label}</span>
                          <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        </button>
                      )
                    )}

                    {contactNotice === 'instagram' && instagramProfiles.some((p) => !p.href) && (
                      <p
                        role="status"
                        className="mt-1 text-[12.5px] leading-relaxed text-azul-escuro"
                      >
                        Perfil ainda não configurado. Atualize{' '}
                        <strong className="font-semibold">instagramHandles</strong> em{' '}
                        <strong className="font-semibold">src/config/siteConfig.ts</strong> para
                        ativar o link.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 9. RODAPÉ */}
      <footer className="bg-roxo-escuro py-14 text-white">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-center">
            <div>
              <a
                href="#inicio"
                className="inline-flex items-center rounded-md focus-visible:outline-lima"
              >
                <BrandMark tone="light" />
              </a>
              <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-white/85">
                {SITE_CONFIG.brand.tagline}. Consultoria de dermocosméticos e rotinas de skincare
                personalizadas.
              </p>
            </div>

            <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-6 gap-y-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[13.5px] text-white/85 whitespace-nowrap transition-colors duration-150 hover:text-lima focus-visible:outline-lima"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#ficha"
                className="text-[13.5px] text-white/85 whitespace-nowrap transition-colors duration-150 hover:text-lima focus-visible:outline-lima"
              >
                Ficha
              </a>
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-5 text-[13px] leading-relaxed text-white/82 md:flex-row md:items-center">
            <p className="max-w-2xl">
              <strong className="font-semibold text-white">Aviso legal:</strong> {LEGAL_DISCLAIMER}
            </p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="self-start font-semibold text-lima underline decoration-lima/50 underline-offset-4 whitespace-nowrap transition-opacity duration-150 hover:opacity-85 focus-visible:outline-lima md:self-auto"
            >
              Política de privacidade
            </button>
          </div>

          <p className="mt-6 text-[12.5px] text-white/70">
            © {SITE_CONFIG.brand.year} {SITE_CONFIG.brand.name}
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            Consultoria de dermocosméticos
          </p>
        </div>
      </footer>

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
