import type { ToolConfig } from '#shared/types/tools'

export const tools: ToolConfig[] = [
  {
    id: 'tree-folder',
    name: 'Visualizador de Árbol de Carpetas',
    description: 'Visualiza la estructura jerárquica de carpetas y archivos de forma interactiva.',
    icon: '🌳',
    path: '/tools/tree-folder',
    tags: ['carpetas', 'estructura', 'árbol'],
  },
  {
    id: 'education-quiz',
    name: 'Quiz de Educación',
    description: 'Practica activa de conceptos de Contentful, Nuxt y Vue con preguntas y respuestas formateadas.',
    icon: '📚',
    path: '/tools/education',
    tags: ['quiz', 'contentful', 'nuxt', 'vue', 'educación'],
  },
]
