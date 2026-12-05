import { defineField, defineType } from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'name' }, description: 'Web address of the project page' }),
    defineField({ name: 'order', type: 'number', description: 'Smaller numbers appear first' }),
    defineField({ name: 'context', type: 'string', description: 'Competition or organization' }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'summary', type: 'text', rows: 3 }),
    defineField({ name: 'highlights', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({ name: 'image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'link', type: 'url' }),
    defineField({
      name: 'body',
      title: 'Case study',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image', fields: [{ name: 'alt', type: 'string', title: 'Image description' }] }],
    }),
  ],
  preview: { select: { title: 'name', subtitle: 'role', media: 'image' } },
})
