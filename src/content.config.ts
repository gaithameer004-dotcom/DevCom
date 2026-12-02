import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

const members = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/members' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      handle: z.string().optional(),
      role: z.string(),
      focusAreas: z.array(z.string()).min(1),
      bio: z.string(),
      avatar: image().optional(),
      joinedYear: z.number().int(),
      order: z.number().int().default(99),
      links: z
        .object({
          github: z.string().url().optional(),
          linkedin: z.string().url().optional(),
          website: z.string().url().optional(),
          x: z.string().url().optional(),
          itchio: z.string().url().optional(),
          email: z.string().email().optional(),
        })
        .default({}),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string().max(160),
      category: z.enum(['games', 'apps', 'web-ai']),
      ownership: z.enum(['collective', 'member', 'startup']),
      ownershipNote: z.string().optional(),
      status: z.enum(['active', 'shipped', 'in-development', 'archived']),
      year: z.number().int(),
      featured: z.boolean().default(false),
      featuredOrder: z.number().int().optional(),
      coverImage: image(),
      coverAlt: z.string(),
      ogImage: image().optional(),
      gallery: z
        .array(
          z.discriminatedUnion('type', [
            z.object({
              type: z.enum(['image', 'gif']),
              src: image(),
              alt: z.string(),
              caption: z.string().optional(),
            }),
            z.object({
              type: z.literal('video'),
              src: z.string(),
              poster: image().optional(),
              alt: z.string(),
              caption: z.string().optional(),
            }),
          ])
        )
        .default([]),
      techStack: z.array(z.string()).min(1),
      members: z
        .array(
          z.object({
            member: reference('members'),
            role: z.string(),
          })
        )
        .min(1),
      externalCollaborators: z
        .array(
          z.object({
            name: z.string(),
            role: z.string(),
            affiliation: z.string().optional(),
            url: z.string().url().optional(),
          })
        )
        .default([]),
      links: z
        .object({
          live: z.string().url().optional(),
          github: z.string().url().optional(),
          itchio: z.string().url().optional(),
          appStore: z.string().url().optional(),
          playStore: z.string().url().optional(),
          website: z.string().url().optional(),
          video: z.string().url().optional(),
        })
        .default({}),
    }),
});

const updates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(200),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      type: z.enum(['devlog', 'launch', 'technical', 'milestone']),
      authors: z.array(reference('members')).min(1),
      relatedProject: reference('projects').optional(),
      tags: z.array(z.string()).default([]),
      coverImage: image().optional(),
      coverAlt: z.string().optional(),
      ogImage: image().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { members, projects, updates };
