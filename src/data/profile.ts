import avatar from '@/assets/profile/avatar.webp'

// ============================================================
// DADOS PESSOAIS — edite aqui nome, links e textos
// ============================================================
export const profile = {
  name: 'Arthur Matos Nascimento',
  firstName: 'Arthur',
  lastName: 'Matos',
  tag: 'arthur.matos',

  // Funções exibidas no efeito de digitação do Hero
  roles: [
    'Desenvolvedor Backend',
    'Desenvolvedor Full Stack',
    'Desenvolvedor Java',
    'Desenvolvedor de APIs REST',
  ],

  email: 'arthurmatospessoal01@gmail.com',
  github: 'https://github.com/ArthurMatos06',
  linkedin: 'https://www.linkedin.com/in/arthur-matos-nascimento-089b40389/',

  avatar,

  availability: 'Disponível para oportunidades',
  status: 'sys.online — buscando oportunidades',

  headline:
    'Desenvolvo aplicações e APIs REST, com foco em backend, arquitetura e soluções escaláveis.',

  about: [
    'Sou desenvolvedor em constante evolução, com foco em desenvolvimento Backend. Tenho estudado e desenvolvido aplicações utilizando Java, Spring Boot, Node.js, TypeScript e Python, explorando conceitos como APIs REST, integração com bancos de dados, autenticação e boas práticas de desenvolvimento.',
    'Também tenho experiência com desenvolvimento Frontend utilizando React e TypeScript. Gosto de entender como as diferentes partes de uma aplicação se conectam, buscando escrever código organizado, seguro e de fácil manutenção.',
  ],

  highlights: [
    { value: 2, suffix: '+', label: 'anos de experiência' },
    { value: 15, suffix: '+', label: 'projetos criados' },
    { value: 8, suffix: '+', label: 'tecnologias no stack' },
    { value: 500, suffix: '+', label: 'commits no GitHub' },
  ],
}