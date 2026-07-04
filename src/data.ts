import { SectorOpportunity, TaxRegimeData } from './types';

export const SECTOR_OPPORTUNITIES: SectorOpportunity[] = [
  {
    id: 'ecommerce',
    name: 'E-commerce & Vendas Online',
    iconName: 'ShoppingBag',
    description: 'Análise de tributação monofásica de PIS/COFINS sobre produtos específicos e substituição tributária de ICMS.',
    detailedPoints: [
      'Recuperação de tributos monofásicos em produtos de higiene, cosméticos, autopeças, etc.',
      'Aproveitamento de créditos de ICMS sobre taxas de marketplaces e gateways.',
      'Otimização de fretes e partilha do DIFAL nas vendas interestaduais.'
    ]
  },
  {
    id: 'servicos',
    name: 'Prestadores de Serviços & Agências',
    iconName: 'Briefcase',
    description: 'Adequação de CNAEs para redução da alíquota efetiva e exclusão do ISS da base de cálculo do PIS/COFINS.',
    detailedPoints: [
      'Exclusão do ISS da base de cálculo das contribuições sociais.',
      'Otimização do Fator R no Simples Nacional para reduzir IR/CSLL.',
      'Revisão de retenções na fonte de INSS e ISSQN de forma administrativa.'
    ]
  },
  {
    id: 'marketing',
    name: 'Marketing Digital & Infoprodutos',
    iconName: 'Megaphone',
    description: 'Planejamento tributário específico para coproduções, lançamentos digitais e venda de e-books (imunidade cultural).',
    detailedPoints: [
      'Aplicação da imunidade constitucional do ICMS/IPI sobre e-books e audiobooks.',
      'Segregação adequada de receitas de serviços (afiliados/coprodutor) vs. comércio (e-books).',
      'Redução de encargos previdenciários e tributários sobre direitos autorais.'
    ]
  },
  {
    id: 'tecnologia',
    name: 'Tecnologia & Programas de Software',
    iconName: 'Laptop',
    description: 'Crédito de PIS/COFINS sobre insumos tecnológicos essenciais e enquadramento ideal (Lei do Bem e no exterior).',
    detailedPoints: [
      'Crédito sobre servidores de nuvem (AWS, Azure) como insumos de produção no Lucro Real.',
      'Isenção de impostos nacionais para exportação de softwares para clientes estrangeiros.',
      'Habilitação em incentivos da Lei do Bem (redução de até 34% de IRPJ/CSLL).'
    ]
  },
  {
    id: 'comercio',
    name: 'Comércio em Geral',
    iconName: 'ShoppingCart',
    description: 'Auditoria de mercadorias com substituição tributária e ressarcimento de ICMS-ST sobre margem real de revenda.',
    detailedPoints: [
      'Ressarcimento de ICMS-ST quando o preço final de venda for inferior à base presumida.',
      'Otimização do PIS/COFINS sobre as contratações de frete, energia e aluguéis.',
      'Readequação do passivo tributário com uso de créditos homologados.'
    ]
  }
];

export const TAX_REGIME_DATA: Record<string, TaxRegimeData> = {
  'Simples Nacional': {
    name: 'Simples Nacional',
    description: 'Regime unificado para micro e pequenas empresas com receita anual de até R$ 4,8 milhões.',
    recoveryPercentage: 0.055, // Average recovery is ~5.5% of annual revenue if product-focused or monofásico applies
    commonErrors: [
      'Falta de segregação de receitas de produtos monofásicos (PIS/COFINS cobrados em duplicidade na revenda).',
      'Falta de aproveitamento de créditos de ICMS-ST na venda interestadual.',
      'Cálculo incorreto do Fator R em empresas de prestação de serviços intelectuais.'
    ]
  },
  'Lucro Presumido': {
    name: 'Lucro Presumido',
    description: 'Regime baseado em uma margem de lucro pré-fixada por lei. Recomendado para médias empresas.',
    recoveryPercentage: 0.12, // Average 12% over 5 years
    commonErrors: [
      'Inclusão do ICMS e ISS na base de cálculo do PIS e da COFINS (temas pacificados pelo STF).',
      'Classificação incorreta de insumos e despesas financeiras em outras rubricas tributárias.',
      'Falha na apropriação de créditos de ICMS sobre energia elétrica e transportes.'
    ]
  },
  'Lucro Real': {
    name: 'Lucro Real',
    description: 'Regime obrigatório para empresas com faturamento acima de R$ 78 milhões, onde o imposto é calculado sobre o lucro líquido contábil.',
    recoveryPercentage: 0.18, // Average 18% over 5-year calculations
    commonErrors: [
      'Falta de aproveitamento de créditos de PIS e COFINS sobre insumos essenciais (conceito amplo do STJ).',
      'Não utilização do regime monofásico de PIS/COFINS nas cadeias de distribuição e atacado.',
      'Subaproveitamento de juros sobre capital próprio (JCP) e depreciações aceleradas.'
    ]
  }
};

export const STEPS = [
  {
    number: '1',
    title: 'Análise Inicial',
    description: 'Você informa os dados básicos da empresa em nosso formulário seguro de forma totalmente online.'
  },
  {
    number: '2',
    title: 'Diagnóstico Especializado',
    description: 'Nossa equipe jurídica realiza uma avaliação preliminar e minuciosa dos últimos 5 anos de faturamento para identificar oportunidades.'
  },
  {
    number: '3',
    title: 'Reunião com Especialista',
    description: 'Apresentamos os resultados em uma reunião estratégica online, detalhando os direitos e as alternativas jurídicas seguras disponíveis.'
  },
  {
    number: '4',
    title: 'Recuperação dos Créditos',
    description: 'Conduzimos todo o procedimento necessário perante os órgãos competentes. Os valores retornam direto para o caixa da empresa.'
  }
];

export const TRUST_ADVANTAGES = [
  {
    title: 'Especialização e Experiência',
    description: 'Foco técnico exclusivo em recuperação de créditos tributários, proporcionando agilidade e altíssima taxa de homologação com a Receita.'
  },
  {
    title: 'Atendimento Nacional Digital',
    description: 'Reuniões por videoconferência com a mesma qualidade de um atendimento presencial, unindo conveniência e eficiência para todo o Brasil.'
  },
  {
    title: 'Segurança e Compliance Jurídico',
    description: 'Nenhuma aventura jurídica. Nossas análises baseiam-se estritamente na jurisprudência consolidada dos Tribunais Superiores (STF/STJ).'
  },
  {
    title: 'Retribuição por Sucesso (Success Fee)',
    description: 'A análise preliminar é sem custo inicial. Na maioria dos casos, nossos honorários principais estão vinculados ao sucesso da recuperação do seu crédito.'
  },
  {
    title: 'Proteção Patrimonial Integrada',
    description: 'Entendemos a recuperação como parte de um planejamento contínuo para blindar o fluxo de caixa corporativo contra autuações e recolhimentos desnecessários.'
  }
];

export const FAQS = [
  {
    question: 'A análise tributária inicial tem algum custo para a minha empresa?',
    answer: 'Não. A análise técnica inicial que identifica a existência de possíveis valores a recuperar nos últimos 5 anos é realizada sem custo para a sua empresa.'
  },
  {
    question: 'Em quanto tempo os valores identificados retornam para o caixa da empresa?',
    answer: 'Para compensações administrativas (restituição de impostos recolhidos a maior), o prazo de homologação e retorno dos recursos costuma ocorrer entre 30 a 90 dias após o protocolo junto à Receita Federal.'
  },
  {
    question: 'A recuperação tributária traz riscos de fiscalização ou auditoria?',
    answer: 'Não, desde que realizada com critério científico e fundamentação nas decisões pacificadas dos tribunais (como o STF e STJ). Nosso foco exclusivo é a conformidade legal para garantir recuperação segura e transparente.'
  },
  {
    question: 'Minha assessoria contábil mensal já não faria esse trabalho?',
    answer: 'A contabilidade mensal foca na conformidade rotineira, emissão de guias e declarações diárias. A recuperação de créditos exige uma auditoria minuciosa de notas retroativas (cruzamento de XMLs) e conhecimento da constante mudança jurisprudencial, operando de forma complementar ao seu contador.'
  }
];
