// ============================================================
// SKILLS — edite os ícones e nomes das tecnologias
// Ícones: https://react-icons.github.io/react-icons (Simple Icons)
// ============================================================
import {
  SiAxios,
  SiCloudinary,
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFastify,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiZod,
} from 'react-icons/si'
import { TbKey, TbLock, TbStack2 } from 'react-icons/tb'
import type { IconType } from 'react-icons'

export type Skill = { name: string; icon: IconType }

export const frontendSkills: Skill[] = [
  { name: 'React', icon: SiReact },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Vite', icon: SiVite },
  { name: 'Zustand', icon: TbStack2 },
  { name: 'Axios', icon: SiAxios },
  { name: 'HTML5', icon: SiHtml5 },
  { name: 'CSS3', icon: SiCss },
]

export const backendSkills: Skill[] = [
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Fastify', icon: SiFastify },
  { name: 'Express', icon: SiExpress },
  { name: 'JWT', icon: SiJsonwebtokens },
  { name: 'bcrypt', icon: TbLock },
  { name: 'SQL', icon: SiMysql },
  { name: 'Cloudinary', icon: SiCloudinary },
  { name: 'Python', icon: SiPython },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Prisma', icon: SiPrisma },
]

export const toolSkills: Skill[] = [
  { name: 'Git', icon: SiGit },
  { name: 'GitHub', icon: SiGithub },
  { name: 'Docker', icon: SiDocker },
  { name: 'OAuth 2.0', icon: TbKey },
  { name: 'Zod', icon: SiZod },
  { name: 'Vercel', icon: SiVercel },
  { name: 'Figma', icon: SiFigma },
]

export const skillGroups = [
  { label: 'Front-end', skills: frontendSkills },
  { label: 'Back-end', skills: backendSkills },
  { label: 'Ferramentas', skills: toolSkills },
]
