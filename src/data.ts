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
    "Consolidado de 01/01 a 09/12/2026 · Meta Ads, Google Ads e vendas registradas no Kommo.",
  featuredRevenue: {
    eyebrow: "Faturamento no CRM · 2026 (01/01–09/12)",
    numericValue: 357164,
    decimals: 0,
    prefix: "R$ ",
    suffix: "",
    unitNote:
      "50 vendas ganhas no Kommo (Closed - Won) · ticket médio R$ 7.143 · mídia no período R$ 34,2 mil (ROAS 10,5x sobre todas as vendas). No Q4 (01/10–09/12): 19 vendas (R$ 130 mil · ROAS 19,3x), sendo R$ 30,4 mil com origem confirmada (ROAS 4,5x) e R$ 41,9 mil sem origem.",
    extraNote:
      "Pipeline em negociação: R$ 2,79 mi em 535 oportunidades (Proposta → Quente · ticket mediano R$ 4.990)"
  },
  channelComparison: {
    title: "Meta Ads × Google Ads (01/01–09/12/2026)",
    subtitle: "Total investido: R$ 34,2 mil · 5.139 contatos gerados (~R$ 6,65/contato)",
    footnote: "No Google, as conversões incluem cliques no WhatsApp e cliques de saída.",
    insight:
      "O Meta traz volume barato (remarketing e prova social); o Google traz intenção de compra (quem busca transmissor para trocar equipamento queimado). Os dois juntos sustentam o funil.",
    rows: [
      {
        label: "Investimento",
        metaValue: "R$ 13.407,62 (39%)",
        googleValue: "R$ 20.766,95 (61%)",
        metaShare: calculateChannelShare(13407.62, 20766.95)
      },
      {
        label: "Impressões",
        metaValue: "1.401.313",
        googleValue: "97.027",
        metaShare: calculateChannelShare(1401313, 97027)
      },
      {
        label: "Cliques / CTR",
        metaValue: "11.832 (0,84%)",
        googleValue: "7.522 (7,75%)",
        metaShare: calculateChannelShare(11832, 7522)
      },
      {
        label: "Conversões",
        metaValue: "4.253 (R$ 3,15)",
        googleValue: "886 (R$ 23,45)",
        metaShare: calculateChannelShare(4253, 886)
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
      value: "R$ 34,2 mil",
      detail: "Meta 39% · Google 61%",
      fillPercent: 61,
      subLabel: "Q4: R$ 6,7 mil"
    },
    {
      label: "Impressões",
      value: "1,50 milhão",
      detail: "Meta 1,40 mi · Google 97 mil",
      fillPercent: 94
    },
    {
      label: "Vendas no CRM 2026",
      value: "50 vendas",
      detail: "R$ 357 mil · ticket médio R$ 7.143 · ROAS ano 10,5x",
      fillPercent: 78
    },
    {
      label: "Cliques / CTR",
      value: "19,4 mil",
      detail: "CTR 7,75% Google · 0,84% Meta",
      fillPercent: 77
    },
    {
      label: "Contatos Gerados",
      value: "~5.140",
      detail: "4.253 Meta + 886 Google",
      fillPercent: 83,
      subLabel: "Custo médio ~R$ 6,65"
    },
    {
      label: "Pipeline Kommo",
      value: "R$ 2,79 mi",
      detail: "535 oportunidades abertas",
      fillPercent: 92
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
  imageSrc: string;
  placeholderFile?: string;
  fallbackTag?: string;
  strategyHighlights?: { title: string; text: string }[];
  metrics: { label: string; value: string }[];
}

export const winsSectionData = {
  eyebrow: "03 · Criativos Campeões & Estratégias Visuais",
  title: "Criativos Campeões & Estratégias",
  subtitle:
    "Prova social real, foto real do produto e busca por intenção sustentaram os menores custos por conversa de 2026: 699 conversas a R$ 2,98 nos 3 campeões do Q4.",
  creatives: [
    {
      id: "win-prova-social",
      badge: "Criativo #01 · Meta · Conversas no WhatsApp",
      title: "Prova Social — \"Faça como o Tiago\"",
      offerTested: "Vídeo gravado pelo cliente: transmissor STR 30 WB operando na rádio dele. Quem usa, confia.",
      visualStat: "375 conversas",
      visualPercent: 92,
      imageSrc: "/assets/aistudio/image_26cc8b87.png",
      placeholderFile: "criativo-01.png",
      fallbackTag: "Print Real do Anúncio",
      metrics: [
        { label: "Período destaque", value: "Q4 (01/10–09/12)" },
        { label: "Custo por conversa", value: "R$ 3,38" },
        { label: "Conversas", value: "375 (981 no ano a R$ 2,94)" }
      ]
    },
    {
      id: "win-nk6000",
      badge: "Criativo #02 · Meta",
      title: "Foto real do NK6000",
      offerTested:
        "Arte com a foto real do processador: \"Graves definidos e agudos cristalinos\" · 1 ano de garantia · Cotar agora.",
      visualStat: "R$ 2,35 / conversa",
      visualPercent: 86,
      imageSrc: "/assets/aistudio/image_79de1405.png",
      placeholderFile: "criativo-02.png",
      fallbackTag: "Print Real do Anúncio",
      metrics: [
        { label: "Período destaque", value: "Q4 (01/10–09/12)" },
        { label: "Custo por conversa", value: "R$ 2,35" },
        { label: "Conversas", value: "232 (1.017 no ano a R$ 2,38)" }
      ]
    },
    {
      id: "win-str100w",
      badge: "Criativo #03 · Meta",
      title: "Vídeo Prova Social do STR 100W",
      offerTested:
        "STR 100 WB ligado + \"Veja o que nossos clientes estão falando\": o transmissor escolhido por dezenas de rádios.",
      visualStat: "R$ 2,94 / conversa",
      visualPercent: 82,
      imageSrc: "/assets/aistudio/image_f90e64fc.png",
      placeholderFile: "criativo-03.png",
      fallbackTag: "Print Real do Anúncio",
      metrics: [
        { label: "Período destaque", value: "Q4 (01/10–09/12)" },
        { label: "Custo por conversa", value: "R$ 2,94" },
        { label: "Conversas", value: "92 (320 no ano)" }
      ]
    }
  ] as CreativeWin[],
  googleHighlight: {
    badge: "Destaque Google Ads · Pesquisa 2026",
    title: "Performance por Campanha no Google Search",
    subtitle: "Campanhas orientadas à intenção de compra e busca por especificação técnica com alta conversão.",
    campaigns: [
      {
        name: "P1 · Transmissores (Necessidade & Autoridade)",
        metrics: [
          { label: "Cliques / Impr.", value: "1.244 cliques · 12.893 impr." },
          { label: "CTR Médio", value: "10,33%" },
          { label: "Custo por Conversão", value: "R$ 39,41" },
          { label: "Conversões", value: "75 leads gerados" }
        ]
      },
      {
        name: "NK001 · Tradução Simultânea & Igrejas",
        metrics: [
          { label: "Cliques / Impr.", value: "629 cliques · 7.216 impr." },
          { label: "CTR Médio", value: "8,72%" },
          { label: "Custo por Conversão", value: "R$ 16,52" },
          { label: "Conversões", value: "260 conversões" }
        ]
      }
    ]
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

export interface LearningCardItem {
  variant: 'worked' | 'avoid';
  tag: string;
  title: string;
  text: string;
  newRule: string;
}

export const learningsSectionData = {
  eyebrow: "04 · Aprendizados",
  title: "O Que Funcionou × O Que Evitar · Regras 2027",
  subtitle: "Diretrizes tiradas dos dados de mídia e do Kommo entre out e dez/2026.",
  items: [
    {
      variant: "worked",
      tag: "FUNCIONOU · CRIATIVOS / PRODUÇÃO",
      title: "Material real > produção artificial",
      text: "Os 3 anúncios mais eficientes do Q4 são material real (vídeo de cliente, foto real do NK6000, vídeo do STR 100W): 699 conversas a R$ 2,98, menos da metade do CPL geral do Q4 (R$ 6,90).",
      newRule: "Captação mensal com data fixa, banco de vídeos por modelo e 1 vídeo de cliente por mês."
    },
    {
      variant: "worked",
      tag: "FUNCIONOU · OFERTA / COMERCIAL",
      title: "Reativação da base + cadência no Kommo",
      text: "Depois do disparo de Black Friday (27/11), 7 vendas da base somaram R$ 50,2 mil até 08/12, ou 39% do faturamento do Q4.",
      newRule: "Régua de reativação trimestral (jan, abr, jun) com oferta e prazo + CRM semanal com o Ian às terças."
    },
    {
      variant: "avoid",
      tag: "EVITAR · ATRIBUIÇÃO / DADOS",
      title: "Venda sem origem = ROAS invisível",
      text: "72% dos leads do Q4 (616 de 859) estão sem tag de origem. 6 das 19 vendas (R$ 41,9 mil) não têm origem: o ROAS confirmado fica em 4,5x quando pode estar perto de 10,7x.",
      newRule: "Nenhuma venda fecha no Kommo sem tag de origem. O SDR confirma a origem no 1º contato e cada anúncio/LP leva um código na mensagem."
    },
    {
      variant: "avoid",
      tag: "EVITAR · FUNIL / VELOCIDADE",
      title: "Lead parado e proposta sem follow-up",
      text: "47% dos leads do Q4 (404) ainda estão em Atendimento; 84 dos 185 perdidos foram por \"sem resposta\" e 312 oportunidades estão paradas em Follow-up D+1.",
      newRule: "Nenhum lead passa 48h em Atendimento, nenhuma proposta passa 7 dias sem contato e todo lead perdido tem motivo registrado."
    }
  ] as LearningCardItem[]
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
      detail:
        "Transmissores, NK001 e NK6000 no ar (23–24/11), com WhatsApp medido como conversão no Google + LP Paredão de Som (prévia 04/12)."
    },
    {
      label: "CRM & Automações",
      value: "11 etapas + 5 automações",
      detail:
        "Cadência D+1/D+3/D+7/D+30 e etapa Quente, tags de produto e origem, IA SDR, motivos de perda e reativação. 859 leads tratados no Q4."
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
    { date: "27/11", item: "Disparo de reativação de Black Friday (leads de 45 dias) → 7 vendas da base, R$ 50,2 mil até 08/12" },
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
    digitalTargetNumeric: 50,
    digitalTargetCaption: "em vendas de origem digital rastreada",
    currentBenchmarkNote:
      "Hoje: ~R$ 13 mil/mês com origem de mídia confirmada · faturamento total do CRM em out–nov: R$ 48,9 mil/mês.",
    bullets: [
      "Rastreio de origem: 28% → 90% dos leads com tag",
      "Conversão lead → venda: ~2,2% → 3%",
      "Custo de mídia por venda rastreada: ≤ R$ 500 (7 a 8 vendas digitais/mês)"
    ],
    shortcutLabel: "Atalho imediato: fechar 10 vendas das 93 oportunidades em Proposta/Quente (R$ 172 mil)",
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
      "Regra de escala: a verba só sobe no Q2 se o custo por venda rastreada do Q1 ficar ≤ R$ 600.",
    stages: [
      {
        stage: "Histórico · Q4/2026",
        period: "out–dez/26",
        budget: "R$ 2.950–3.165/mês",
        leadsRange: "435–480 contatos/mês",
        cplTarget: "CPL R$ 6,12 (out) · R$ 7,27 (nov)",
        qualification: "Estruturar funil, LPs e CRM",
        barPercent: 62
      },
      {
        stage: "Q1 2027 · Consolidação",
        period: "jan–mar/27",
        budget: "R$ 3.200–3.450/mês",
        leadsRange: "430–480 contatos/mês",
        cplTarget: "CPL ≤ R$ 7,50",
        qualification: "Anúncios campeões de volta ao ar, LPs no domínio, pipeline e rastreio de origem",
        barPercent: 78
      },
      {
        stage: "Q2 2027 · Escala Qualificada",
        period: "abr–jun/27",
        budget: "R$ 3.500–4.000/mês",
        leadsRange: "500–550 contatos/mês",
        cplTarget: "CPL ≤ R$ 8",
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
        detail:
          "Mapa de clientes pelo Brasil e depoimentos em vídeo de emissoras operando com transmissores Telenick. O vídeo de cliente foi o anúncio com mais conversas do ano (981)."
      },
      {
        id: "revisao-fabrica",
        title: "Revisão preventiva de fábrica",
        impact: "Receita Recorrente & Upgrade",
        detail:
          "Serviço de revisão para o parque instalado como receita recorrente e porta de entrada para troca de equipamento. 168 leads hoje em Suporte no Kommo são a base para ofertar."
      },
      {
        id: "combo-antena",
        title: "Combo transmissor + kit antena/cabo",
        impact: "+R$ 1.000–2.500 por venda",
        detail:
          "Aumento direto do ticket médio (hoje R$ 6,9 mil) oferecendo a solução completa de irradiação já configurada."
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
        impact: "DESTRAVAR R$ 2,79 MI EM ABERTO",
        detail:
          "Campanhas no Kommo + remarketing para as 535 oportunidades abertas. A reativação da Black Friday já gerou R$ 50 mil em 3 semanas."
      }
    ] as NewIdeaItem[],
    pendingValidation:
      "Falta levantar/confirmar com Nícolas: meta de faturamento total da empresa, margem por produto, viabilidade do frete grátis e capacidade operacional de revisão técnica."
  }
};

export interface AlwaysOnRowItem {
  front: string;
  channel: string;
  budget: string;
  isTotal?: boolean;
}

export const alwaysOnBasePlan = {
  eyebrow: "Base Always-On · Semestre Inteiro",
  title: "BASE ALWAYS-ON (roda o semestre inteiro)",
  rows: [
    {
      front: "Transmissores (intenção)",
      channel: "Google Search + LP Transmissores",
      budget: "R$ 1.000/mês"
    },
    {
      front: "NK001 Igrejas",
      channel: "Google Search + LP NK001",
      budget: "R$ 450/mês (R$ 15/dia)"
    },
    {
      front: "Conversas WhatsApp",
      channel: "Meta (conversa + remarketing LP 90D)",
      budget: "R$ 850/mês"
    },
    {
      front: "Total always-on",
      channel: "Base fixa mensal do semestre",
      budget: "~R$ 2.300/mês (as frentes sazonais somam R$ 600–1.000/mês por cima)",
      isTotal: true
    }
  ] as AlwaysOnRowItem[]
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
  monthTotal?: string;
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
          { label: "Meta esperada", value: "10 vendas das 93 oportunidades em Proposta/Quente", highlight: true }
        ]
      },
      {
        title: "Paredão Sincronizado",
        period: "jan–fev (até Carnaval 06–10/02)",
        budgetNumeric: 600,
        fields: [
          { label: "Oferta / produto", value: "Transmissor STR 25/30 WB para paredões" },
          { label: "Canal", value: "Meta + Google (publicar a campanha que está em rascunho) + LP Paredão (Norte/Nordeste)" },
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
      },
      {
        title: "NK001 Igrejas · reforço",
        period: "a partir de 01/02",
        budgetNumeric: 150,
        fields: [
          { label: "Oferta / produto", value: "Tradução simultânea e auxílio auditivo" },
          { label: "Canal", value: "Google Search (aumentar o orçamento da campanha que já roda)" },
          { label: "Criativo / ângulo", value: "Ninguém da igreja fica de fora da mensagem" },
          { label: "Verba", value: "+R$ 150 (de R$ 450 para R$ 600)" }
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
        title: "Ouça a Diferença (NK6000)",
        period: "março",
        budgetNumeric: 400,
        fields: [
          { label: "Oferta / produto", value: "NK6000" },
          { label: "Canal", value: "Meta (vídeo) + remarketing" },
          { label: "Criativo / ângulo", value: "Áudio comparativo antes/depois na saída do processador" },
          { label: "Verba", value: "R$ 400" }
        ]
      },
      {
        title: "Revisão de Fábrica",
        period: "mar–abr",
        budgetNumeric: 300,
        fields: [
          { label: "Oferta / produto", value: "Revisão preventiva do parque instalado." },
          { label: "Canal", value: "Google + base do CRM (168 leads em Suporte)" },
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
          { label: "Meta esperada", value: "5 vendas (referência: a reativação da BF fez 7)", highlight: true }
        ]
      },
      {
        title: "Expansão de Mídia",
        period: "a partir de abr (Q2)",
        budgetNumeric: 3500,
        fields: [
          {
            label: "Objetivo / escala",
            value: "Subir de ~R$ 3.300/mês para R$ 3.500–4.000/mês se o custo por venda rastreada do Q1 ficar ≤ R$ 600"
          },
          {
            label: "Canal",
            value: "Meta + Google nas frentes de menor custo por venda (prioridade: NK001 e Prova Social)"
          },
          { label: "Projeção", value: "Calibrada por CPL, taxa de qualificação e conversão apurados no período anterior." },
          { label: "Verba", value: "R$ 3.300 → R$ 3.500–4.000/mês" },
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
      "Registrar 100% das vendas no Kommo com tag de origem confirmada no 1º contato.",
      "SDR (Ian) com cadência D+1/D+3/D+7 e propostas enviadas em até 24h.",
      "Gravar conteúdo mensal: bancada, áudio do NK6000 e 1 vídeo de cliente/rádio por mês.",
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
      "Checagem semanal de anúncios com erro, reprovados ou parados nas duas contas.",
      "Automações no Kommo, régua de reativação e IA de atendimento no recesso."
    ]
  },
  risksTitle: "Riscos Principais & Pontos de Atenção",
  risks: [
    "Perda de origem das vendas: 72% dos leads do Q4 sem tag (cliente editando a mensagem do WhatsApp / registro sem tag).",
    "Atraso na gravação de conteúdo técnico (bancada e comparativo sonoro do NK6000).",
    "Pipeline parado sem follow-up: 535 oportunidades (R$ 2,79 mi) e 47% dos leads do Q4 ainda em Atendimento.",
    "Dependência de uma única pessoa na operação comercial (Ian).",
    "Anúncios campeões fora do ar por erro de veiculação.",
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
      when: "Janeiro · até 09/01",
      what: "Religar campeões e limpar contas: corrigir os erros dos anúncios Prova Social e STR 100W, ativar os anúncios novos parados e corrigir os 3 anúncios reprovados e o conflito de negativas no Google.",
      who: "Manu + Andreas"
    },
    {
      when: "Janeiro · até 15/01",
      what: "LPs novas e LP Paredão no domínio oficial; publicar a campanha Paredões (hoje em rascunho); Pipeline 2027 e Paredão Sincronizado no ar.",
      who: "V4 (Giovanna, Manu) + Nícolas (aprovação)"
    },
    {
      when: "Janeiro · toda terça",
      what: "CRM semanal com o Ian para destravar propostas e garantir cadência D+1/D+3/D+7. Meta: zerar os leads com mais de 48h em Atendimento.",
      who: "Andreas + Ian"
    },
    {
      when: "Janeiro · 1ª semana",
      what: "Check-in mensal com fechamento consolidado de dezembro e abertura de janeiro.",
      who: "Andreas, Bella + Nícolas"
    },
    {
      when: "Fevereiro · 01/02",
      what: "Lançamento das frentes Dia Mundial do Rádio, NK2000 Anatel e reforço de verba no NK001 Igrejas.",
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
      what: "Campanha Reativação Q2 e revisão de verba conforme critério de escala (custo por venda rastreada ≤ R$ 600).",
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
      what: "Relatório semanal de tráfego · revisão de negativas · checagem de anúncios com erro/reprovados · auditoria de pipeline · % de leads com origem · dashboard mensal.",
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
