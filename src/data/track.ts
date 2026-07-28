import { EXAMPLE_APP } from '@/constants/app'
import { module00Ambiente } from '@/data/module-00-ambiente'
import { module01Git } from '@/data/module-01-git'
import { module02HtmlCss } from '@/data/module-02-html-css'
import { module03Javascript } from '@/data/module-03-javascript'
import { module04Dom } from '@/data/module-04-dom'
import { module05Typescript } from '@/data/module-05-typescript'
import { module06React } from '@/data/module-06-react'
import { module07Ui } from '@/data/module-07-ui'
import { module08Architecture } from '@/data/module-08-architecture'
import { module09ReactQuery } from '@/data/module-09-react-query'
import { module10Supabase } from '@/data/module-10-supabase'
import { module11Integrator } from '@/data/module-11-integrator'
import { skeletonModules } from '@/data/modules-skeleton'
import type { Track } from '@/types/content'

export const track: Track = {
  id: 'track-main',
  title: 'Trilha profissional: do Git ao Supabase',
  description:
    'Aprendizado progressivo teórico e prático, alinhado ao mercado, com exemplos evolutivos da Estante — e-commerce de livros.',
  exampleApp: {
    name: EXAMPLE_APP.name,
    tagline: EXAMPLE_APP.tagline,
    description: EXAMPLE_APP.description,
  },
  modules: [
    module00Ambiente,
    module01Git,
    module02HtmlCss,
    module03Javascript,
    module04Dom,
    module05Typescript,
    module06React,
    module07Ui,
    module08Architecture,
    module09ReactQuery,
    module10Supabase,
    module11Integrator,
    ...skeletonModules,
  ],
}
