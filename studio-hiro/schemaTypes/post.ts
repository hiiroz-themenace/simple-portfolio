import { defineField, defineType } from 'sanity'

export const post = defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'publishedAt', title: 'Date', type: 'datetime', initialValue: () => new Date().toISOString() }),
    defineField({ name: 'excerpt', type: 'text', rows: 2, description: 'Short text shown on the card' }),
    defineField({
      name: 'body',
      type: 'array',
      of: [
        { type: 'block', of: [{ type: 'latex', title: 'Inline math' }] },
        { type: 'latex', title: 'Math block' },
        { type: 'image', fields: [{ name: 'alt', type: 'string', title: 'Image description' }] },
        {
          type: 'object',
          name: 'video',
          title: 'Video',
          fields: [
            { name: 'url', type: 'url', title: 'Google Drive or YouTube link' },
            {
              name: 'shape',
              type: 'string',
              title: 'Video shape',
              options: { list: ['Wide (16:9)', 'Standard (4:3)', 'Square', 'Vertical (9:16)'] },
              initialValue: 'Wide (16:9)',
            },
          ],
        },
      ],
    }),
  ],
})
