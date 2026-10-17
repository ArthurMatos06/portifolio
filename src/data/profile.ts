// ============================================================
// DADOS PESSOAIS — edite aqui nome, links e textos
// ============================================================
export const profile = {
  name: 'Arthur Matos Nascimento',
  firstName: 'Arthur',
  lastName: 'Matos',
  tag: '<arthur.matos />',
  role: 'Full-stack em formação',
  // Funções exibidas no efeito de digitação do Hero
  roles: [
    'Desenvolvedor Front-end',
    'Criador de interfaces',
    'React Developer',
    'Full-stack em formação',
  ],
  email: 'arthurmatospessoal01@gmail.com',
  github: 'https://github.com/ArthurMatos06',
  linkedin: 'https://www.linkedin.com/in/arthur-matos-nascimento-089b40389/',
  // Caminho de uma foto opcional (coloque em src/assets e importe);
  // vazio => monograma "AM" com moldura neon
  avatar: 'FotoPerfil.jpg',
  availability: 'Disponível para novos projetos',
  status: 'sys.online — aceitando oportunidades',
  headline:
    'Crio interfaces modernas, acessíveis e de alta performance — do conceito ao código.',
  about: [
    'Sou desenvolvedor em constante evolução, apaixonado por transformar ideias em interfaces rápidas, acessíveis e com identidade própria. Hoje foco no ecossistema React, mas já transito pelo back-end com Node.js e Python.',
    'Gosto de pensar em produto: cada pixel, animação e linha de código deve ter um propósito. Este portfólio é um playground onde aplico o que aprendo — design system, animação e performance.',
  ],
  highlightLabel: 'destaques',
  highlights: [
    { value: 2, suffix: '+', label: 'anos de experiência' },
    { value: 15, suffix: '+', label: 'projetos criados' },
    { value: 8, suffix: '+', label: 'tecnologias no stack' },
    { value: 500, suffix: '+', label: 'commits no GitHub' },
  ],
}

export type Highlight = (typeof profile.highlights)[number]
