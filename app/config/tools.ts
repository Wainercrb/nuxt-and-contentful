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
  // Agrega más tools aquí
  // {
  //   id: 'json-formatter',
  //   name: 'Formateador JSON',
  //   description: 'Formatea y valida JSON con syntax highlighting.',
  //   icon: '{ }',
  //   path: '/tools/json-formatter',
  //   tags: ['json', 'formatter'],
  // },
]
