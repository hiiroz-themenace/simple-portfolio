import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Hiro Portfolio',
  projectId: 'yc4po2e5',
  dataset: 'production',
  plugins: [structureTool()],
  schema: { types: schemaTypes },
})
