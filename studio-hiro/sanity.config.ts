import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { latexInput } from 'sanity-plugin-latex-input'
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Hiro Portfolio',
  projectId: 'yc4po2e5',
  dataset: 'production',
  plugins: [structureTool(), latexInput()],
  schema: { types: schemaTypes },
})