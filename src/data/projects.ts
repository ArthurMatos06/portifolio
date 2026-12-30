import barberFlowPreview from "@/assets/projects/barber-flow.webp";
import tvFlowPreview from "@/assets/projects/tv-flow.webp";

// ============================================================
// PROJETOS — edite aqui seus projetos
// preview: imagem importada de src/assets/projects (WebP, ~960px de largura,
//          suficiente para o card em telas 2x) ou '' para gerar um
//          preview placeholder estilizado
// demo: URL real; omita (ou deixe vazio) enquanto não houver — o botão fica oculto
// repo: URL real do repositório
// ============================================================
export type Project = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  category: "Web App" | "Landing Page" | "Dashboard";
  preview: string;
  demo?: string;
  repo: string;
};

export const projects: Project[] = [
  {
    slug: "tv-flow",
    title: "TvFlow",
    description:
      "Plataforma de descoberta de filmes e séries com busca avançada, favoritos, avaliações e perfis de usuário. Integrada à API do TMDB, com autenticação segura e backend próprio.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "TanStack Query",
      "Zustand",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Zod",
      "Cloudinary",
      "TMDB API",
    ],
    category: "Web App",
    preview: tvFlowPreview,
    demo: "https://tv-flow-gamma.vercel.app/",
    repo: "https://github.com/ArthurMatos06/TVFLow",
  },
  {
    slug: "barber-flow",
    title: "Barber Flow",
    description:
      "Plataforma de agendamento para barbearias com autenticação via Google, catálogo de serviços, seleção de datas e horários e gerenciamento de agendamentos. Desenvolvida com Next.js e PostgreSQL.",
    tech: [
      "Next.js",
      "TypeScript",
      "NextAuth.js",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "shadcn/ui",
      "React Hook Form",
      "Zod",
      "Sonner",
      "next-themes",
      "Vitest",
    ],
    category: "Web App",
    preview: barberFlowPreview,
    demo: "https://barber-flow-nine-delta.vercel.app/",
    repo: "https://github.com/ArthurMatos06/barber-flow",
  },
  {
    slug: "portfolio-pessoal",
    title: "Portfólio Pessoal",
    description:
      "Este site: single page com scroll suave, efeitos de spotlight, tilt 3D e animações de revelação — tudo respeitando prefers-reduced-motion.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Lenis",
      "shadcn/ui",
    ],
    category: "Landing Page",
    preview: "",
    repo: "https://github.com/ArthurMatos06/portifolio",
  },
];

// Categorias derivadas automaticamente (para o filtro)
export const projectCategories = [
  "Todos",
  ...new Set(projects.map((p) => p.category)),
];
