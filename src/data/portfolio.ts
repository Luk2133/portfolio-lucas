export type CaseDetailBlock = {
  heading: string;
  text: string;
  aside: string;
};

export type CaseDetailMeta = {
  label: string;
  value: string;
};

export type CaseDetail = {
  summary: string;
  meta: CaseDetailMeta[];
  blocks: CaseDetailBlock[];
};

export type PortfolioCase = {
  slug: string;
  year: string;
  title: string;
  description: string;
  category: string;
  detail: CaseDetail;
};

export const workItems: PortfolioCase[] = [];

export const projectItems: PortfolioCase[] = [
  {
    slug: "gerador-titulos-carl",
    year: "Planejado",
    title: "Gerador de Títulos do Carl",
    description:
      "Aplicação temática inspirada no Carl, de Brawl Stars, pensada para gerar títulos criativos de forma rápida e divertida.",
    category: "Próximo projeto",
    detail: {
      summary:
        "Projeto planejado para praticar lógica de programação, manipulação de textos e criação de uma interface temática e responsiva.",
      meta: [
        { label: "Status", value: "Planejado" },
        { label: "Tipo", value: "Projeto pessoal" },
        { label: "Objetivo", value: "Praticar desenvolvimento front-end" },
      ],
      blocks: [
        {
          heading: "Ideia",
          text: "Criar uma experiência inspirada no universo do Carl em que o usuário possa gerar combinações de títulos e copiar o resultado.",
          aside: "O projeto será desenvolvido como parte da evolução prática em JavaScript.",
        },
        {
          heading: "Funcionalidades planejadas",
          text: "Geração aleatória, opção de tentar novamente, botão para copiar e identidade visual temática.",
          aside: "O escopo poderá crescer conforme o desenvolvimento avançar.",
        },
        {
          heading: "Próximo passo",
          text: "Definir as listas de palavras, desenhar a primeira interface e implementar a lógica do gerador.",
          aside: "Status atual: planejamento.",
        },
      ],
    },
  },
  {
    slug: "website-institucional-igreja",
    year: "Planejado",
    title: "Website Institucional para Igreja",
    description:
      "Site pensado para fortalecer a presença digital de uma igreja, reunindo informações, agenda, localização e canais de contato com a comunidade.",
    category: "Projeto real",
    detail: {
      summary:
        "Projeto planejado para uma necessidade real, com foco em comunicação clara, navegação simples e boa experiência no celular.",
      meta: [
        { label: "Status", value: "Planejado" },
        { label: "Tipo", value: "Website institucional" },
        { label: "Público", value: "Igreja e comunidade local" },
      ],
      blocks: [
        {
          heading: "Objetivo",
          text: "Organizar as principais informações da igreja em um site acessível e fácil de consultar.",
          aside: "O projeto será desenvolvido para uma demanda real do Sr. Robson.",
        },
        {
          heading: "Conteúdo planejado",
          text: "Apresentação da igreja, horários de culto, agenda, endereço, mapa e formas de contato.",
          aside: "A estrutura final será definida junto ao responsável pelo projeto.",
        },
        {
          heading: "Próximo passo",
          text: "Levantar as necessidades, reunir os conteúdos e criar o primeiro protótipo responsivo.",
          aside: "Status atual: planejamento.",
        },
      ],
    },
  },
];

export function getWorkItem(slug: string) {
  return workItems.find((item) => item.slug === slug);
}

export function getProjectItem(slug: string) {
  return projectItems.find((item) => item.slug === slug);
}
