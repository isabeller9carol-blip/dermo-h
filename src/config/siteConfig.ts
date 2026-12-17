/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DA DERMOÔH
 * ============================================================================
 * Para personalizar o site, edite os valores marcados com "[COLOCAR AQUI]".
 *
 * - Foto da consultora: salve sua imagem na pasta /public/assets/ (por exemplo,
 *   /public/assets/consultora.jpg) e preencha `photoUrl: '/assets/consultora.jpg'`.
 * - WhatsApp: preencha `whatsappDisplay` como deseja exibir e `whatsappDigits`
 *   apenas com números, incluindo código do país (55) e DDD. Ex.: '5511999999999'.
 * - Instagram: preencha `instagramHandle` sem o "@". Ex.: 'dermooh.skincare'.
 * - Ficha HTML: substitua o conteúdo de /public/ficha-dermooh-arquivo.html pelo
 *   arquivo file:///C:/Users/isabe/Downloads/ficha-dermooh-arquivo.html.
 * ============================================================================
 */

export const LEGAL_DISCLAIMER =
  'A consultoria cosmética não substitui diagnóstico, prescrição ou acompanhamento médico.';

export const PLACEHOLDER_MARKER = '[COLOCAR AQUI]';

export const SITE_CONFIG = {
  brand: {
    name: 'DERMOÔH',
    tagline: 'Cuidado inteligente para a sua pele',
    logoUrl: '/assets/aistudio/Logo_dermocosm_tico_colorido_e_moderno__1__83639997.png',
    logoAlt: 'Logotipo oficial da DERMOÔH Dermocosméticos — cuidado inteligente para a sua pele',
    year: 2026,
  },
  consultant: {
    /** Deixe vazio ('') para exibir o espaço reservado com [COLOCAR AQUI]. */
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_20.18.27_a214203d.jpeg',
    photoAlt: 'Retrato de Isabelle, dermoconsultora de beleza da DERMOÔH',
    name: 'Isabelle',
    role: 'Dermoconsultora de beleza',
    bioParagraphs: [
      {
        text: 'Meu nome é Isabelle, sou dermoconsultora de beleza e atuo há 2 anos no segmento farmacêutico, auxiliando pessoas a desenvolverem rotinas de skincare personalizadas, respeitando as necessidades da pele e a realidade de cada uma.',
      },
      {
        text: 'Ao longo dessa trajetória, participei de eventos, treinamentos e experiências com marcas reconhecidas do mercado dermocosmético, como La Roche-Posay, Bioderma, Galderma, entre outras, ampliando meus conhecimentos e minha experiência na prática.',
      },
      {
        text: 'Foi a partir dessa vivência que nasceu a DERMOÔH: com o propósito de levar informação confiável, orientação segura e conhecimento sobre cuidados com a pele a cada vez mais pessoas.',
        highlightBrand: true,
      },
      {
        text: 'Acreditamos que cuidar da pele não precisa ser complicado, inacessível ou baseado em promessas milagrosas. Nosso compromisso é descomplicar o skincare, aproximar a ciência da realidade das pessoas e incentivar escolhas conscientes para uma pele saudável, bem cuidada e que envelheça com qualidade.',
      },
      {
        text: 'Afinal, a pele é o maior órgão do nosso corpo e merece atenção durante toda a vida.',
      },
      {
        text: 'A DERMOÔH nasceu para democratizar o acesso à informação sobre skincare, conectar pessoas ao conhecimento e transformar a maneira como enxergamos o cuidado com a pele.',
        emphasis: true,
      },
      {
        text: 'Porque cuidar da pele não é sobre perfeição. É sobre conhecimento, constância e saúde.',
        closing: true,
      },
    ],
  },
  contact: {
    /** Exibição do número na página. Ex.: '(11) 99999-9999' */
    whatsappDisplay: '(11) 99164-3822',
    /** Apenas dígitos com 55 + DDD. Ex.: '5511999999999'. Mantenha '[COLOCAR AQUI]' enquanto não definir. */
    whatsappDigits: '5511991643822',
    /** Link direto do WhatsApp (quando preenchido, tem prioridade sobre whatsappDigits). */
    whatsappUrl: 'https://wa.me/5511991643822?s=p',
    whatsappMessage:
      'Olá! Vim pelo site da DERMOÔH e gostaria de saber mais sobre a consultoria de dermocosméticos.',
    /** Perfis do Instagram (usuário sem "@" e link direto opcional). */
    instagramHandles: [
      {
        handle: 'isaadermo',
        url: 'https://www.instagram.com/isaadermo?bqrl=MWJxYjN5a2h2aXZ2Zw%3D%3D&utm_source=qr',
      },
      {
        handle: 'dermoooh',
        url: 'https://www.instagram.com/dermoooh?dmpr=MTB6eHB3czRyMGs4ZA%3D%3D&utm_source=qr',
      },
    ],
    /** E-mail para contato e solicitações LGPD */
    email: '[COLOCAR AQUI]',
    /** Dias e horários de atendimento */
    hours: 'Das 8:00 às 20:00, de segunda a sexta',
  },
  privacy: {
    controllerName: '[COLOCAR AQUI — Nome completo ou razão social]',
    documentId: '[COLOCAR AQUI — CPF ou CNPJ, se aplicável]',
    lastUpdated: '[COLOCAR AQUI — mês/ano]',
  },
  ficha: {
    /** Caminho do arquivo HTML incorporado (dentro da pasta /public). */
    embedSrc: '/assets/aistudio/ficha-dermooh-arquivo__1__5bbd87a0.html',
    sourceCommentPath: 'file:///C:/Users/isabe/Downloads/ficha-dermooh-arquivo.html',
    /** Prazo exibido na seção de benefícios. */
    turnaroundAndPriceNote: 'até 1 dia.',
  },
} as const;

export function isConfigured(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.includes(PLACEHOLDER_MARKER);
}

export function getWhatsAppHref(): string | null {
  if (isConfigured(SITE_CONFIG.contact.whatsappUrl)) {
    return SITE_CONFIG.contact.whatsappUrl.trim();
  }
  if (!isConfigured(SITE_CONFIG.contact.whatsappDigits)) {
    return null;
  }
  const digits = SITE_CONFIG.contact.whatsappDigits.replace(/\D/g, '');
  if (digits.length < 10) {
    return null;
  }
  const text = encodeURIComponent(SITE_CONFIG.contact.whatsappMessage);
  return `https://wa.me/${digits}?text=${text}`;
}

export function getInstagramHref(rawHandle: string, customUrl?: string): string | null {
  if (customUrl && isConfigured(customUrl)) {
    return customUrl.trim();
  }
  if (!isConfigured(rawHandle)) {
    return null;
  }
  const handle = rawHandle.replace(/^@+/, '').trim();
  if (!handle) {
    return null;
  }
  return `https://instagram.com/${encodeURIComponent(handle)}`;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Preencha a ficha',
    description:
      'Você responde com calma às perguntas sobre a sensação da sua pele, seus hábitos diários, o que já usa em casa e o que espera da rotina.',
    detail: 'Etapa inicial online',
  },
  {
    number: '02',
    title: 'Análise da pele e da rotina',
    description:
      'Suas respostas e seus produtos atuais são observados com atenção para identificar excessos, lacunas e combinações cosméticas que façam sentido.',
    detail: 'Olhar individual',
  },
  {
    number: '03',
    title: 'Rotina personalizada',
    description:
      'Você recebe um guia claro com sugestões de dermocosméticos, ordem de aplicação e orientações práticas para manhã e noite, alinhadas ao seu ritmo.',
    detail: 'Guia de fácil leitura',
  },
  {
    number: '04',
    title: 'Acompanhamento opcional',
    description:
      'Se preferir, pode contar com um acompanhamento para tirar dúvidas durante a adaptação e realizar pequenos ajustes cosméticos ao longo do tempo.',
    detail: 'Conforme sua necessidade',
  },
];

export interface BenefitItem {
  id: 'produtos' | 'uso' | 'ativos' | 'economia';
  kicker: string;
  title: string;
  description: string;
  featured?: boolean;
}

export const BENEFITS: BenefitItem[] = [
  {
    id: 'produtos',
    kicker: 'Seleção criteriosa',
    title: 'Produtos adequados ao seu tipo de pele',
    description:
      'Sugestões escolhidas levando em conta a textura, o sensorial, o clima em que você vive e as características cosméticas da sua pele — sem listas genéricas copiadas da internet.',
    featured: true,
  },
  {
    id: 'uso',
    kicker: 'Clareza no dia a dia',
    title: 'Orientação de uso correto',
    description:
      'Passo a passo objetivo com ordem de aplicação, frequência sugerida e quantidade aproximada para manter o cuidado leve e fácil de seguir.',
  },
  {
    id: 'ativos',
    kicker: 'Ciência acessível',
    title: 'Entendimento dos ativos',
    description:
      'Explicações diretas e sem jargões sobre o papel de cada ingrediente sugerido, para que você saiba o porquê de cada etapa e ganhe autonomia nas próximas escolhas.',
  },
  {
    id: 'economia',
    kicker: 'Consumo consciente',
    title: 'Economia com compras mais assertivas',
    description:
      'Menos compras por impulso e menos frascos esquecidos no armário. Sempre que possível, a rotina aproveita o que você já tem e prioriza o essencial.',
    featured: true,
  },
];

export interface AudienceProfile {
  number: string;
  title: string;
  description: string;
}

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    number: '01',
    title: 'Quem quer começar do zero',
    description:
      'Se a quantidade de rótulos e promessas confunde, a consultoria organiza o básico bem feito para você dar o primeiro passo com tranquilidade.',
  },
  {
    number: '02',
    title: 'Quem deseja melhorar a rotina atual',
    description:
      'Ideal para quem já tem produtos em casa, mas sente dúvida se está usando na ordem certa ou se alguma etapa está sobrando ou faltando.',
  },
  {
    number: '03',
    title: 'Quem quer entender o que usar',
    description:
      'Para quem busca compreender ativos, texturas e combinações cosméticas de forma clara, sem depender apenas de tendências passageiras.',
  },
];

export interface CosmeticConcern {
  id: string;
  label: string;
  focus: string;
  guidance: string;
}

export const COSMETIC_CONCERNS: CosmeticConcern[] = [
  {
    id: 'acne',
    label: 'Acne',
    focus: 'Orientação cosmética para pele com tendência à acne',
    guidance:
      'Apoio na escolha de limpeza gentil, texturas leves e dermocosméticos voltados ao cuidado diário de peles com tendência a cravos e espinhas, sempre respeitando a integridade da barreira cutânea.',
  },
  {
    id: 'manchas',
    label: 'Manchas',
    focus: 'Orientação cosmética para uniformização do tom aparente',
    guidance:
      'Organização de rotina com atenção especial à fotoproteção diária e a ativos cosméticos que auxiliam no cuidado e na aparência mais uniforme da pele.',
  },
  {
    id: 'oleosidade',
    label: 'Oleosidade',
    focus: 'Equilíbrio cosmético e controle de brilho excessivo',
    guidance:
      'Seleção de veículos leves, hidratação adequada e higienização equilibrada para ajudar no conforto ao longo do dia sem ressecar excessivamente a superfície da pele.',
  },
  {
    id: 'ressecamento',
    label: 'Ressecamento',
    focus: 'Reforço de hidratação e conforto cosmético',
    guidance:
      'Sugestões de fórmulas com agentes hidratantes e emolientes que contribuem para a maciez, o toque agradável e o cuidado da barreira de hidratação.',
  },
  {
    id: 'sensibilidade',
    label: 'Sensibilidade',
    focus: 'Rotina suave focada em conforto diário',
    guidance:
      'Priorização de etapas enxutas, ativos cosméticos calmantes e introdução gradual de produtos para reduzir a chance de desconfortos na rotina.',
  },
  {
    id: 'sinais-envelhecimento',
    label: 'Sinais de envelhecimento',
    focus: 'Cuidados cosméticos para linhas finas e firmeza aparente',
    guidance:
      'Alinhamento de proteção solar, hidratação consistente e ativos cosméticos antioxidantes ou renovadores, respeitando a tolerância e o momento de cada pele.',
  },
  {
    id: 'falta-vico',
    label: 'Falta de viço',
    focus: 'Estímulo cosmético à luminosidade e aparência descansada',
    guidance:
      'Ajustes na hidratação, proteção e renovação cosmética suave para favorecer um aspecto mais iluminado, macio e cuidado no dia a dia.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'como-funciona',
    question: 'Como funciona a consultoria de dermocosméticos da DERMOÔH?',
    answer:
      'O processo começa com o preenchimento da ficha de skincare aqui no site. A partir das suas respostas, eu analiso seu perfil cosmético e os produtos que você já utiliza para montar uma rotina personalizada, com sugestões adequadas ao seu momento, explicação dos ativos e orientações práticas de uso.',
  },
  {
    id: 'iniciantes',
    question: 'Preciso já entender de skincare ou ter vários produtos?',
    answer:
      'Não. A consultoria é pensada tanto para quem está começando do zero quanto para quem já possui uma rotina. Todo o conteúdo é escrito em linguagem simples, direta e acessível, sem exigir uma lista longa de etapas.',
  },
  {
    id: 'aproveitar-produtos',
    question: 'Vou precisar comprar tudo novo ou posso aproveitar o que já tenho?',
    answer:
      'Sempre que os produtos que você já possui estiverem dentro da validade e fizerem sentido para o seu perfil cosmético, a prioridade é aproveitá-los na rotina e indicar novas compras apenas onde realmente houver necessidade.',
  },
  {
    id: 'substitui-medico',
    question: 'A consultoria substitui uma consulta com dermatologista?',
    answer:
      'Não. A consultoria cosmética não substitui diagnóstico, prescrição ou acompanhamento médico. O foco da DERMOÔH é a orientação sobre dermocosméticos de venda livre e organização da rotina diária. Caso existam condições de pele que precisem de avaliação clínica, a recomendação é procurar um médico dermatologista.',
  },
  {
    id: 'prazo-valor',
    question: 'Em quanto tempo recebo a análise da minha rotina?',
    answer:
      'O prazo para análise é de até 1 dia. Se tiver qualquer dúvida antes de seguir, você também pode chamar pelo WhatsApp na seção de contato.',
  },
  {
    id: 'orcamento-marcas',
    question: 'As sugestões respeitam o meu orçamento?',
    answer:
      'Sim. A ficha permite informar a faixa de investimento desejada para os produtos, e as sugestões cosméticas consideram o que cabe na sua realidade, priorizando custo-benefício e adequação ao seu perfil.',
  },
  {
    id: 'garantia-resultados',
    question: 'A consultoria garante um resultado específico na pele?',
    answer:
      'Não é possível garantir resultados específicos, pois cada pele reage de forma única a fatores como rotina, constância, ambiente, alimentação e histórico individual. O compromisso da DERMOÔH é oferecer uma orientação cosmética cuidadosa, transparente e personalizada.',
  },
  {
    id: 'privacidade-dados',
    question: 'Como os dados informados na ficha são protegidos?',
    answer:
      'As informações enviadas na ficha são utilizadas exclusivamente para a condução da sua consultoria cosmética e comunicação relacionada ao atendimento, em conformidade com a Lei Geral de Proteção de Dados (LGPD). Você pode consultar os detalhes na nossa Política de Privacidade no rodapé.',
  },
];

export const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#para-quem-e', label: 'Para quem é' },
  { href: '#duvidas', label: 'Dúvidas' },
  { href: '#contato', label: 'Contato' },
] as const;
