import provaSocialImg from './assets/images/telenick_prova_social_radio_1796912984405.jpg';
import nk6000Img from './assets/images/telenick_nk6000_processor_1796912984736.jpg';
import str100wImg from './assets/images/telenick_str100w_bancada_1796912984905.jpg';
import { calculateChannelShare } from './utils/metrics';

export const openingData = {
  eyebrow: "01 · Capa & Identificação do Projeto",
  titlePrefix: "Retrospectiva 2026 & Planejamento 1º Semestre",
  titleHighlight: "2027",
  client: "Telenick",
  tagline: "Do transmissor à venda: construindo o digital de quem coloca o Brasil no ar",
  clientDescription:
    "Fabricante nacional de transmissores FM e áudio profissional · Santa Rita do Sapucaí/MG (\"Vale da Eletrônica\") · 30+ anos",
  metadata: [
    {
      label: "Período da Retrospectiva",
      value: "Jan–Dez/2026 (Meta + Google) · foco analítico out–dez/2026 (handover 24/09, kickoff 07/10)"
    },
    {
      label: "Horizonte de Planejamento",
      value: "Jan–Jun/2027 · Propostas V4 para validação com Nícolas"
    },
    {
      label: "Decisor & Comercial",
      value: "Nícolas Rocha (dono) · SDR: Ian Lopes"
    },
    {
      label: "Squad V4 & Parceria",
      value: "Andreas (líder), Felipe Stefanato, Emanuelle (Manu), Giovanna, Sara e Bella · Cliente há 3 anos (squad desde 01/10)"
    }
  ]
};

export interface PerformanceBarMetric {
  label: string;
  metaValue: string;
  googleValue: string;
  metaShare: number;
}

export interface PerformanceCardMetric {
  label: string;
  value: string;
  detail: string;
  fillPercent: number;
  subLabel?: string;
}

export interface MonthlySalesRow {
  month: string;
  investment: string;
  contacts: string;
  salesRevenue: string;
}

export const performance2026Data = {
  eyebrow: "02 · Resultados de Mídia & Faturamento Consolidado",
  title: "Faturamento & Mídia 2026",
  subtitle:
    "Consolidado de 01/01 a 04/12/2026 · Meta Ads, Google Ads e atribuição de vendas informadas pelo cliente.",
  featuredRevenue: {
    eyebrow: "Pipeline Aberto no Kommo · ROAS ~9,6x (Set–Nov)",
    numericValue: 500,
    decimals: 0,
    prefix: "R$ ",
    suffix: " mil",
    unitNote:
      "~R$ 500 mil em propostas abertas no Kommo · ~R$ 53 mil em vendas estimadas set–nov (mídia ~R$ 5,5–6 mil) · Conversão lead → venda ~2%."
  },
  channelComparison: {
    title: "Meta Ads × Google Ads (01/01–04/12/2026)",
    subtitle: "Total investido: ~R$ 33,9 mil · ~5.100 contatos gerados (~R$ 6,60/contato)",
    insight:
      "O Meta traz volume barato (remarketing e prova social); o Google traz intenção de compra (quem busca transmissor para trocar equipamento queimado). Os dois juntos sustentam o funil.",
    rows: [
      {
        label: "Investimento",
        metaValue: "~R$ 13.353 (39%)",
        googleValue: "R$ 20.500,92 (61%)",
        metaShare: calculateChannelShare(13353, 20500.92)
      },
      {
        label: "Impressões",
        metaValue: "~1.395.600",
        googleValue: "96.053",
        metaShare: calculateChannelShare(1395600, 96053)
      },
      {
        label: "Cliques / CTR",
        metaValue: "11.754 (0,84%)",
        googleValue: "7.461 (7,77%)",
        metaShare: calculateChannelShare(11754, 7461)
      },
      {
        label: "Conversões",
        metaValue: "4.231 (R$ 3,16)",
        googleValue: "882 (R$ 23,23)",
        metaShare: calculateChannelShare(4231, 882)
      }
    ] as PerformanceBarMetric[]
  },
  monthlyTable: {
    title: "Faturamento Gerado & Atribuído (Vendas Informadas)",
    rows: [
      {
        month: "Set/26 (transição)",
        investment: "R$ 2.600",
        contacts: "—",
        salesRevenue: "~R$ 27 mil (3 vendas para paredões de R$ 5 mil citadas)"
      },
      {
        month: "Out/26",
        investment: "~R$ 2.600–3.000",
        contacts: "214 leads no CRM",
        salesRevenue: "6 vendas (sem valor consolidado; 3 atribuídas a conversas de outubro)"
      },
      {
        month: "Nov/26",
        investment: "R$ 3.129,46",
        contacts: "433 (CPL R$ 7,23)",
        salesRevenue: "~R$ 26 mil · 203 leads no funil · 66 propostas"
      },
      {
        month: "Dez/26 (até 04/12)",
        investment: "Parcial",
        contacts: "44 (CPL R$ 9,11)",
        salesRevenue: "Sem venda confirmada até 04/12"
      }
    ] as MonthlySalesRow[]
  },
  cards: [
    {
      label: "Investimento 2026",
      value: "R$ 33,9 mil",
      detail: "Meta 39% · Google 61%",
      fillPercent: 61,
      subLabel: "~R$ 13,4 mil vs R$ 20,5 mil"
    },
    {
      label: "Impressões",
      value: "1,49 milhão",
      detail: "Meta ~1,40 mi · Google 96 mil",
      fillPercent: 94
    },
    {
      label: "Alcance Meta",
      value: "~648 mil",
      detail: "Pessoas alcançadas no Meta",
      fillPercent: 78
    },
    {
      label: "Cliques / CTR",
      value: "19,2 mil",
      detail: "CTR 7,77% Google · 0,84% Meta",
      fillPercent: 77
    },
    {
      label: "Contatos Gerados",
      value: "~5.100",
      detail: "4.231 Meta + 882 Google",
      fillPercent: 83,
      subLabel: "Custo médio ~R$ 6,60"
    },
    {
      label: "Pipeline Kommo",
      value: "~R$ 500 mil",
      detail: "Em propostas abertas no CRM",
      fillPercent: 90,
      subLabel: "ROAS set–nov ≈ 9,6x"
    }
  ] as PerformanceCardMetric[],
  pendingVerification:
    "Falta levantar/confirmar: faturamento digital mês a mês consolidado (out e dez), vendas por produto (transmissor × paredão × NK6000/NK001/NK2000), vendas marcadas como \"orgânico\" por perda de origem e separação jan–set vs. out–dez na mídia."
};

export interface CreativeWin {
  id: string;
  badge: string;
  title: string;
  offerTested: string;
  visualStat: string;
  visualPercent: number;
  imageSrc?: string;
  imageAlt?: string;
  fallbackTag?: string;
  strategyHighlights?: { title: string; text: string }[];
  metrics: { label: string; value: string }[];
}

export const winsSectionData = {
  eyebrow: "03 · Criativos Campeões & Estratégias Visuais",
  title: "Criativos Campeões & Estratégias",
  subtitle:
    "Formatos reais de bancada, prova social em rádios e busca por intenção direta sustentaram os menores custos por conversa de 2026.",
  creatives: [
    {
      id: "win-prova-social",
      badge: "Criativo #01 · Meta Remarketing",
      title: "Prova Social (vídeo de uso real)",
      offerTested: "Transmissor funcionando em rádio de verdade; \"quem usa, confia\".",
      visualStat: "45 conversas",
      visualPercent: 92,
      imageSrc: provaSocialImg,
      imageAlt: "Transmissor FM da Telenick em operação real em emissora de rádio",
      fallbackTag: "Prova Social · Uso Real",
      metrics: [
        { label: "Período destaque", value: "01–08/10 (maior volume)" },
        { label: "Custo remarketing", value: "< R$ 3 (mín. R$ 2,12)" },
        { label: "Conversas", value: "45" }
      ]
    },
    {
      id: "win-nk6000",
      badge: "Criativo #02 · Meta",
      title: "Foto do NK6000",
      offerTested: "Processador de áudio profissional com foto real do equipamento.",
      visualStat: "R$ 1,66 / conversa",
      visualPercent: 86,
      imageSrc: nk6000Img,
      imageAlt: "Processador de áudio profissional NK6000 da Telenick",
      fallbackTag: "Produto Real · NK6000",
      metrics: [
        { label: "Período destaque", value: "01–08/10" },
        { label: "Custo por conversa", value: "R$ 1,66" },
        { label: "Conversas", value: "43" }
      ]
    },
    {
      id: "win-str100w",
      badge: "Criativo #03 · Meta",
      title: "Vídeo rústico do STR 100W",
      offerTested: "Demonstração direta de bancada, sem produção artificial.",
      visualStat: "R$ 1,61 / conversa",
      visualPercent: 82,
      imageSrc: str100wImg,
      imageAlt: "Teste de bancada do transmissor FM STR 100W da Telenick",
      fallbackTag: "Bancada · STR 100W",
      metrics: [
        { label: "Período destaque", value: "01–08/10" },
        { label: "Custo por conversa", value: "R$ 1,61" },
        { label: "Conversas", value: "23" }
      ]
    }
  ] as CreativeWin[],
  googleHighlight: {
    badge: "Destaque Google Ads · Pesquisa",
    title: "NK001 — Tradução Simultânea & Auxílio Auditivo para Igrejas",
    stat: "24 conversões a R$ 7,49",
    detail: "Performance já na 1ª semana de veiculação · CTR médio de ~10% na rede de pesquisa."
  },
  businessContext: {
    eyebrow: "Validações Visuais & Próximos Passos",
    title: "O Que Funcionou, Prioridade 2027 & Pontos a Levantar",
    highlights: [
      {
        label: "O Que Funcionou",
        value:
          "Vídeos rústicos de bancada e de uso real (público técnico confia mais no equipamento operando do que em peça produzida), foto real do produto e 3 ilustrações esquemáticas para paredão (aprovadas em 11/11)."
      },
      {
        label: "Prioridade em 2027",
        value:
          "Comparativo de áudio do NK6000 gravado na saída do processador, depoimentos de rádios clientes e banco de vídeos de bancada por modelo (25W, 30W, 100W)."
      },
      {
        label: "Falta Levantar / Confirmar",
        value:
          "Prints oficiais do Gerenciador (Prova Social, NK6000, STR 100W), CTR individual Meta, métricas por criativo de nov–dez e estados com menor custo por venda (Norte/Nordeste)."
      }
    ]
  }
};

export interface LearningFailureItem {
  tag: string;
  title: string;
  worked: string;
  avoid: string;
  newRule: string;
}

export const learningsSectionData = {
  eyebrow: "04 · Aprendizados",
  title: "O Que Funcionou × O Que Evitar · Regras 2027",
  subtitle: "Diretrizes práticas consolidadas a partir dos testes e auditorias de out–dez/2026.",
  items: [
    {
      tag: "Geografia / Segmentação",
      title: "Intenção exata & LP dedicada × Tráfego aberto",
      worked: "Google Search por intenção (\"transmissor FM\", troca por queima) e Norte/Nordeste para paredões de som.",
      avoid: "NK6000 aberto (90% de leads desqualificados antes de negativar \"amplificador\") e anúncio levando para a home.",
      newRule: "Palavras exatas + lista de negativas revisada toda semana; cada produto com campanha e LP próprias."
    },
    {
      tag: "Criativos / Produção",
      title: "Captação mensal fixa × Gravação sem agenda",
      worked: "Vídeos rústicos de bancada, prova social em rádios e foto real do equipamento.",
      avoid: "Depender da agenda do Nícolas para gravar (áudio comparativo do NK6000 pendente desde outubro).",
      newRule: "Calendário de captação mensal com data fixa; banco completo de vídeos por modelo."
    },
    {
      tag: "Atribuição / Dados",
      title: "Rastreio no Kommo × Perda de origem no WhatsApp",
      worked: "Tags automáticas de origem e produto no Kommo + dashboard mensal de leitura.",
      avoid: "Origem perdida quando o cliente edita a mensagem do WhatsApp (vendas marcadas como \"orgânico\" no Omie/CRM).",
      newRule: "SDR confirma a origem no 1º contato e registra 100% das vendas no Kommo com tag de origem."
    },
    {
      tag: "Oferta / Comercial",
      title: "Cadência SDR & reativação × Pipeline parado",
      worked: "Cadência D+1/D+3/D+7, reativação de leads de 45 dias na Black Friday (5+ \"Quero!\") e alerta anti-serviço na LP do NK001.",
      avoid: "Propostas paradas sem follow-up (~R$ 500 mil acumulados no pipeline) e uso da LP antiga de transmissores.",
      newRule: "CRM semanal com o Ian (terças); nenhuma proposta fica 7 dias sem contato."
    }
  ] as LearningFailureItem[]
};

export interface TimelinePhaseItem {
  label: string;
  value: string;
  detail: string;
}

export interface MeetingItem {
  date: string;
  topic: string;
}

export interface TechDeliveryItem {
  date: string;
  item: string;
}

export const projectTimeline2026Data = {
  eyebrow: "05 · Volume de Entregas & Rituais do Projeto",
  title: "Volume de Entregas & Governança 2026",
  subtitle: "Entregas técnicas, rituais semanais e estrutura comercial implementada entre out e dez/2026.",
  phases: [
    {
      label: "Reuniões & Rituais",
      value: "7 online",
      detail: "De out a dez + handover interno (24/09) e CRM semanal com o Ian às terças, 15h30 (desde 08/12)."
    },
    {
      label: "Landing Pages",
      value: "4 LPs",
      detail: "Transmissores, NK001 e NK6000 (23–24/11, no ar até 01/12) + LP Paredão de Som (prévia 04/12)."
    },
    {
      label: "CRM & Automações",
      value: "5+ estruturas",
      detail: "Tags origem/produto, follow-up D+1/D+3/D+7, tagueamento por palavra-chave, IA SDR e reativação."
    }
  ] as TimelinePhaseItem[],
  meetings: [
    { date: "07/10", topic: "Kickoff e apresentação do time" },
    { date: "16/10", topic: "Alinhamento semanal" },
    { date: "23/10", topic: "Check-in semanal" },
    { date: "04/11", topic: "Fechamento de outubro" },
    { date: "17/11", topic: "Alinhamento e treinamento do SDR (Nícolas + Ian)" },
    { date: "23/11", topic: "Apresentação das novas LPs" },
    { date: "01/12", topic: "Check-in mensal (fechamento de novembro)" }
  ] as MeetingItem[],
  creativeDeliverables:
    "3 ilustrações esquemáticas (LP Paredão, aprovadas em 11/11) · 2 vídeos brutos do NK6000 editados para LP · fotos reais de antenas e cabos (12/11) · 15 títulos para Google de Paredões (08/10) · relatórios semanais de tráfego.",
  techDeliveries: [
    { date: "08/10", item: "Estrutura Google Ads \"Paredões de Som\" (funil, títulos, negativas)" },
    { date: "19/10", item: "Guia de Boas Práticas do SDR (reenviado em 04/11)" },
    { date: "22/10", item: "Tags de origem e produto no Kommo" },
    { date: "28/10", item: "Automação follow-up D+1/D+3/D+7 · alerta anti-serviço na LP do NK001" },
    { date: "05/11", item: "Dashboard de outubro (Vercel)" },
    { date: "06/11", item: "Tagueamento automático por palavra-chave no Kommo" },
    { date: "17/11", item: "Planilha de controle comercial do SDR" },
    { date: "18/11", item: "Número \"TELENICK IA SDR\"" },
    { date: "23–24/11", item: "3 LPs novas (Transmissores, NK001, NK6000), no Google Ads até 01/12" },
    { date: "24/11", item: "2 planilhas de auditoria de leads e oportunidades" },
    { date: "27/11", item: "Disparo de reativação de Black Friday (leads de 45 dias)" },
    { date: "04/12", item: "LP Paredão de Som (prévia final para aprovação)" }
  ] as TechDeliveryItem[],
  pendingNote: "Falta levantar (eKyte): total de estáticos e vídeos de anúncio publicados e total de relatórios semanais."
};

export interface MediaScaleStage {
  stage: string;
  period: string;
  budget: string;
  leadsRange: string;
  cplTarget: string;
  qualification: string;
  barPercent: number;
}

export interface NewIdeaItem {
  id: string;
  title: string;
  impact: string;
  detail: string;
}

export const goals2027Data = {
  eyebrow: "06 · Visão, Metas de Crescimento & Escala de Mídia",
  title: "Visão 2027, Metas & Novas Alavancas",
  expansion: {
    digitalCurrentLabel: "R$ 40 mil/mês",
    digitalTargetNumeric: 50,
    digitalTargetLabel: "R$ 50 mil/mês até jun/2027",
    conversionLabel: "Conversão lead → venda: 2% → 4%",
    costPerSaleLabel: "Custo por venda alvo: R$ 500–600 (8 a 10 transmissores/mês)",
    shortcutLabel: "Atalho imediato: fechar 10% do pipeline aberto de R$ 500 mil = R$ 50 mil",
    productSplit: [
      { label: "Transmissores para rádios", value: "R$ 30 mil/mês", sharePercent: 60 },
      { label: "Paredões de som", value: "R$ 10 mil/mês", sharePercent: 20 },
      { label: "NK6000, NK2000, NK001 & kits antena/cabo", value: "R$ 10 mil/mês", sharePercent: 20 }
    ]
  },
  mediaScale: {
    eyebrow: "Escala de Mídia & Projeção",
    title: "Evolução de Investimento, Contatos & Qualificação",
    subtitle:
      "Critério de qualificação: lead com produto definido (tag no Kommo), interesse em compra (não serviço/conserto) e orçamento em até 24h.",
    scaleRule:
      "Critério de escala: +R$ 500/mês de verba quando o custo por venda permanecer < R$ 600 por 2 meses seguidos.",
    stages: [
      {
        stage: "Histórico · Q4/2026",
        period: "out–dez/26",
        budget: "R$ 2.600–3.130/mês",
        leadsRange: "~430 contatos/mês (nov)",
        cplTarget: "CPL R$ 7,23",
        qualification: "Estruturar funil, LPs e CRM",
        barPercent: 62
      },
      {
        stage: "Q1 2027 · Consolidação",
        period: "jan–mar/27",
        budget: "R$ 2.600–3.100/mês",
        leadsRange: "400–450 contatos/mês",
        cplTarget: "CPL ≤ R$ 7,50",
        qualification: "LPs novas no ar, fechamento de pipeline e conversão",
        barPercent: 78
      },
      {
        stage: "Q2 2027 · Escala Qualificada",
        period: "abr–jun/27",
        budget: "R$ 3.100–3.600/mês",
        leadsRange: "450–550 contatos/mês",
        cplTarget: "CPL ≤ R$ 8 (maior qualificação)",
        qualification: "Produtos de margem alta e temporada junina",
        barPercent: 95
      }
    ] as MediaScaleStage[]
  },
  newIdeasSection: {
    eyebrow: "Alavancas de Crescimento 2027",
    title: "Novas Alavancas de Crescimento",
    subtitle: "7 frentes táticas propostas pela V4 para validar com o Nícolas e acelerar margem, recorrência e fechamento.",
    ideas: [
      {
        id: "radios-confiam",
        title: "\"Rádios que confiam na Telenick\"",
        impact: "Prova Social Nacional",
        detail: "Mapa de clientes pelo Brasil e depoimentos em vídeo de emissoras operando com transmissores Telenick."
      },
      {
        id: "revisao-fabrica",
        title: "Revisão preventiva de fábrica",
        impact: "Receita Recorrente & Upgrade",
        detail: "Serviço de revisão para o parque instalado como receita recorrente e porta de entrada para troca de equipamento."
      },
      {
        id: "combo-antena",
        title: "Combo transmissor + kit antena/cabo",
        impact: "+R$ 1.000–2.500 por venda",
        detail: "Aumento direto do ticket médio oferecendo a solução completa de irradiação já configurada."
      },
      {
        id: "frete-gratis",
        title: "Frete grátis Brasil",
        impact: "Argumento \"Direto da Fábrica\"",
        detail: "Diferencial competitivo para quebrar objeção logística na compra direta com o fabricante."
      },
      {
        id: "anatel-nk2000",
        title: "Conformidade Anatel com o NK2000",
        impact: "Margem acima de 50%",
        detail: "Campanha técnica focada em emissoras que precisam adequar equipamentos às normas da Anatel."
      },
      {
        id: "reativacao-trimestral",
        title: "Régua de reativação trimestral",
        impact: "Destravar ~R$ 500 mil parados",
        detail: "Campanhas periódicas no Kommo e remarketing para recuperar propostas que não fecharam na primeira janela."
      }
    ] as NewIdeaItem[],
    pendingValidation:
      "Falta levantar/confirmar com Nícolas: meta de faturamento total da empresa, margem por produto, viabilidade do frete grátis e capacidade operacional de revisão técnica."
  }
};

export interface CampaignDetailField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CampaignCardItem {
  title: string;
  period: string;
  budgetNumeric?: number;
  previewImageSrc?: string;
  previewImageAlt?: string;
  fields: CampaignDetailField[];
}

export interface MonthQuadrantPlan {
  index: string;
  month: string;
  quarterLabel: string;
  focusTitle?: string;
  campaigns: CampaignCardItem[];
}

export const q1CampaignsSchedule: MonthQuadrantPlan[] = [
  {
    index: "01",
    month: "Janeiro",
    quarterLabel: "Q1 · 2027",
    campaigns: [
      {
        title: "Pipeline 2027",
        period: "05–31/01",
        budgetNumeric: 300,
        fields: [
          { label: "Oferta / produto", value: "Fechar propostas abertas com condição de início de ano." },
          { label: "Canal", value: "Kommo + remarketing Meta." },
          { label: "Criativo / ângulo", value: "Mensagem em vídeo do Nícolas." },
          { label: "Verba", value: "R$ 300" },
          { label: "Meta esperada", value: "10% do pipeline", highlight: true }
        ]
      },
      {
        title: "Paredão Sincronizado",
        period: "jan–fev (até Carnaval 06–10/02)",
        budgetNumeric: 600,
        fields: [
          { label: "Oferta / produto", value: "Transmissor 25/30W para paredões." },
          { label: "Canal", value: "Meta + Google + LP Paredão (Norte/Nordeste)." },
          { label: "Criativo / ângulo", value: "Carros tocando juntos." },
          { label: "Verba", value: "R$ 600/mês" },
          { label: "Meta esperada", value: "4 vendas/mês", highlight: true }
        ]
      }
    ]
  },
  {
    index: "02",
    month: "Fevereiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Autoridade no rádio",
    campaigns: [
      {
        title: "Dia Mundial do Rádio",
        period: "01–13/02",
        budgetNumeric: 400,
        fields: [
          { label: "Oferta / produto", value: "Combo transmissor + kit antena/cabo." },
          { label: "Canal", value: "Meta + Google." },
          { label: "Criativo / ângulo", value: "Homenagem às rádios clientes." },
          { label: "Verba", value: "R$ 400" }
        ]
      },
      {
        title: "Sua rádio em dia com a Anatel",
        period: "fev–mar",
        budgetNumeric: 300,
        fields: [
          { label: "Oferta / produto", value: "NK2000 (conformidade técnica)." },
          { label: "Canal", value: "Google." },
          { label: "Criativo / ângulo", value: "Checklist de conformidade." },
          { label: "Verba", value: "R$ 300/mês" }
        ]
      }
    ]
  },
  {
    index: "03",
    month: "Março",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Margem alta",
    campaigns: [
      {
        title: "Revisão de Fábrica",
        period: "mar–abr",
        budgetNumeric: 300,
        fields: [
          { label: "Oferta / produto", value: "Revisão preventiva do parque instalado." },
          { label: "Canal", value: "Google + base do CRM." },
          { label: "Criativo / ângulo", value: "Técnico na bancada." },
          { label: "Verba", value: "R$ 300/mês" },
          { label: "Meta esperada", value: "10 revisões", highlight: true }
        ]
      }
    ]
  },
  {
    index: "04",
    month: "Abril",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Base, recorrência & escala",
    campaigns: [
      {
        title: "Reativação Q2",
        period: "01–30/04",
        budgetNumeric: 300,
        fields: [
          { label: "Oferta / produto", value: "Leads e propostas parados no Kommo." },
          { label: "Canal", value: "WhatsApp/Kommo + remarketing." },
          { label: "Criativo / ângulo", value: "Depoimento de rádio." },
          { label: "Verba", value: "R$ 300" },
          { label: "Meta esperada", value: "5 vendas", highlight: true }
        ]
      },
      {
        title: "Expansão de Mídia",
        period: "a partir de abr (Q2)",
        budgetNumeric: 3500,
        fields: [
          { label: "Objetivo / escala", value: "Avançar de R$ 2.600/mês para R$ 3.500/mês com base nos indicadores validados no Q1." },
          { label: "Canal", value: "Meta Ads + Google Ads (frentes de menor custo por venda)." },
          { label: "Projeção", value: "Calibrada por CPL, taxa de qualificação e conversão apurados no período anterior." },
          { label: "Verba", value: "R$ 2.600 → R$ 3.500/mês" },
          { label: "Meta esperada", value: "Escala previsível mantendo CAC", highlight: true }
        ]
      }
    ]
  },
  {
    index: "05",
    month: "Maio",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Pré-temporada junina",
    campaigns: [
      {
        title: "Temporada Junina",
        period: "mai–jun",
        budgetNumeric: 500,
        fields: [
          { label: "Oferta / produto", value: "Transmissores FM (linha completa) + oferta específica de sincronização com paredão." },
          { label: "Canal", value: "Meta + Google + LP Paredão (Nordeste e praças juninas)." },
          { label: "Criativo / ângulo", value: "Festa junina com som sincronizado, paredões tocando juntos e envio direto da fábrica." },
          { label: "Verba", value: "R$ 500/mês" }
        ]
      }
    ]
  },
  {
    index: "06",
    month: "Junho",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Prova social & reativação CRM",
    campaigns: [
      {
        title: "Rádios que confiam na Telenick",
        period: "junho",
        budgetNumeric: 400,
        fields: [
          { label: "Oferta / produto", value: "Ação de prova social: mapa de clientes + depoimentos reais." },
          { label: "Canal", value: "Meta + YouTube." },
          { label: "Criativo / ângulo", value: "Rádios pelo Brasil operando com Telenick." },
          { label: "Verba", value: "R$ 400" }
        ]
      },
      {
        title: "Reativação CRM (Últimos 3 Meses)",
        period: "01–30/06",
        budgetNumeric: 300,
        fields: [
          { label: "Oferta / produto", value: "Reativação de leads e propostas dos últimos 3 meses (abr–jun) dentro do Kommo." },
          { label: "Canal", value: "Kommo CRM + WhatsApp + remarketing Meta." },
          { label: "Criativo / ângulo", value: "Prova social das emissoras + condição de fechamento do semestre." },
          { label: "Verba", value: "R$ 300 (remarketing + base CRM)" }
        ]
      }
    ]
  }
];

export const scheduleFooterNote = {
  budgetSummary: "Verba mensal total prevista: R$ 2.600–3.100 no Q1 e até R$ 3.600 no Q2, conforme critério de escala.",
  pendingValidation:
    "Falta levantar/confirmar: condições comerciais (frete grátis, combo, condição de início de ano), gravação do áudio do NK6000 e lista de rádios para depoimento."
};

export const premisesAndRisksData = {
  eyebrow: "08 · Premissas, Responsabilidades & Riscos",
  title: "Compromissos Lado Telenick & Lado V4",
  subtitle: "Alinhamentos contínuos para preservar atribuição, velocidade comercial e escala previsível.",
  clientSide: {
    title: "Compromissos da Telenick",
    points: [
      "Registrar 100% das vendas no Kommo com origem confirmada no 1º contato.",
      "SDR (Ian) com cadência D+1/D+3/D+7 e propostas enviadas em até 24h.",
      "Gravar conteúdo mensal (bancada, áudio do NK6000 e depoimentos de rádios).",
      "Aprovar LPs e ofertas em até 48h.",
      "Manter estoque dos modelos mais vendidos (STR 25/30 WB, kits) e definir condições comerciais (frete, combo).",
      "Manter orçamento de mídia estável e pagamento em dia."
    ]
  },
  agencySide: {
    title: "Compromissos da V4",
    points: [
      "Palavras exatas e negativas revisadas toda semana; controle rigoroso de CPL e custo por venda.",
      "CRM semanal com o Ian (terças) e auditoria mensal do pipeline.",
      "Produção com material real, sem IA; vídeos de bancada e prova social.",
      "LPs no domínio oficial e otimização contínua (CRO).",
      "Dashboard mensal e relatório semanal de tráfego.",
      "Automações no Kommo, régua de reativação e IA de atendimento no recesso."
    ]
  },
  risksTitle: "Riscos Principais & Pontos de Atenção",
  risks: [
    "Perda de origem das vendas (cliente editando mensagem do WhatsApp / registro sem tag).",
    "Atraso na gravação de conteúdo técnico (bancada e comparativo sonoro do NK6000).",
    "Pipeline parado sem follow-up sistemático (~R$ 500 mil em propostas abertas).",
    "Dependência de uma única pessoa na operação comercial (Ian).",
    "Sazonalidade comercial de dezembro e início de janeiro."
  ]
};

export interface DeliveryRowItem {
  when: string;
  periodDetail?: string;
  what: string;
  who: string;
}

export const deliveriesTableData = {
  eyebrow: "09 · Rotina de Execução — O Quê, Quem & Quando",
  title: "Cadência de Execução Mês a Mês (Jan–Jun/2027)",
  subtitle: "Responsabilidades e marcos conectados ao plano tático e à governança semanal.",
  rows: [
    {
      when: "Janeiro · até 15/01",
      what: "LPs novas e LP Paredão no domínio oficial; campanhas Pipeline 2027 e Paredão Sincronizado no ar.",
      who: "V4 (Giovanna, Manu) + Nícolas (aprovação)"
    },
    {
      when: "Janeiro · toda terça",
      what: "CRM semanal com o Ian para destravar propostas e garantir cadência D+1/D+3/D+7.",
      who: "Andreas + Ian"
    },
    {
      when: "Janeiro · 1ª semana",
      what: "Check-in mensal com fechamento consolidado de dezembro e abertura de janeiro.",
      who: "Andreas, Bella + Nícolas"
    },
    {
      when: "Fevereiro · 01/02",
      what: "Lançamento das frentes Dia Mundial do Rádio, NK2000 Anatel e NK001 para igrejas.",
      who: "V4 + Nícolas (condições)"
    },
    {
      when: "Fevereiro · até 10/02",
      what: "Gravação do áudio comparativo na saída do processador NK6000.",
      who: "Nícolas"
    },
    {
      when: "Março · até 31/03",
      what: "Campanhas Ouça a Diferença (NK6000) e Revisão de Fábrica; fechamento do Q1 por produto.",
      who: "V4 + Nícolas + Ian"
    },
    {
      when: "Abril · 01–30/04",
      what: "Campanha Reativação Q2 e revisão de verba conforme critério de escala (custo/venda < R$ 600).",
      who: "Andreas + Manu + Ian"
    },
    {
      when: "Maio · a partir de 01/05",
      what: "Temporada Junina (Nordeste) e captação de depoimentos de rádios clientes.",
      who: "V4 + Nícolas"
    },
    {
      when: "Junho · até 30/06",
      what: "Campanha \"Rádios que confiam na Telenick\", fechamento do semestre e planejamento do 2º semestre.",
      who: "Todos (Telenick + Squad V4)"
    },
    {
      when: "Contínuo · semanal/mensal",
      what: "Relatório semanal de tráfego · revisão de negativas · auditoria de pipeline · dashboard mensal.",
      who: "Manu, Andreas, Ian"
    }
  ] as DeliveryRowItem[]
};

export const closingData = {
  eyebrow: "10 · Encerramento & Mensagem de Visão",
  headline: "Há 30 anos a Telenick coloca o Brasil no ar.",
  subheadline: "Em 2027, vamos colocar a Telenick na frente de cada rádio que precisa dela.",
  tagline: "Equipamento de fábrica, resultado de fábrica: previsível, rastreado e escalável.",
  goalSummary:
    "Meta do semestre: R$ 50 mil/mês em faturamento digital até junho/2027 (+25% sobre R$ 40 mil), dobrando conversão de 2% para 4% e transformando os ~R$ 500 mil em propostas abertas em contratos fechados."
};
