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
  liveUrl?: string;
  detail: CaseDetail;
};

export const workItems: PortfolioCase[] = [];

export const projectItems: PortfolioCase[] = [
  {
    slug: "website-institucional-igreja",
    year: "Publicado",
    title: "Website Institucional da Igreja Fé",
    description:
      "Site institucional desenvolvido para a Igreja Fé, reunindo informações, horários, agenda e canais de contato em uma experiência simples e responsiva.",
    category: "Projeto real",
    liveUrl: "https://igrejafe.netlify.app/",
    detail: {
      summary:
        "Website institucional desenvolvido e publicado para fortalecer a presença digital da Igreja Fé e facilitar o acesso às principais informações da comunidade.",
      meta: [
        { label: "Status", value: "Publicado" },
        { label: "Tipo", value: "Website institucional" },
        { label: "Público", value: "Igreja e comunidade local" },
      ],
      blocks: [
        {
          heading: "Objetivo",
          text: "Organizar as principais informações da Igreja Fé em um site acessível, responsivo e fácil de consultar.",
          aside: "Projeto desenvolvido para uma necessidade real da igreja.",
        },
        {
          heading: "Conteúdo",
          text: "Apresentação da igreja, horários de culto, agenda, localização e formas de contato com a comunidade.",
          aside: "A estrutura foi pensada para funcionar bem tanto no celular quanto no computador.",
        },
        {
          heading: "Publicação",
          text: "O site está publicado e disponível online por meio da Netlify.",
          aside: "Endereço: igrejafe.netlify.app",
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
