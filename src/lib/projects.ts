import type { CollectionEntry } from 'astro:content';

export type OwnershipType = 'collective' | 'member' | 'startup';
export type ProjectCategory = 'games' | 'apps' | 'web-ai';
export type ProjectStatus = 'active' | 'shipped' | 'in-development' | 'archived';

export const OWNERSHIP_META: Record<
  OwnershipType,
  { label: string; shortLabel: string; description: string }
> = {
  collective: {
    label: 'Collective Project',
    shortLabel: 'Collective',
    description: 'Jointly built and shared by collective members.',
  },
  member: {
    label: 'Member Project',
    shortLabel: 'Member Owned',
    description: '100% independently owned by its member creator(s).',
  },
  startup: {
    label: 'Co-founded / Startup',
    shortLabel: 'Startup',
    description: 'Independent startup venture co-founded by a collective member.',
  },
};

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  games: 'Games',
  apps: 'Apps',
  'web-ai': 'Web & AI',
};

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  active: 'Active',
  shipped: 'Shipped',
  'in-development': 'In Development',
  archived: 'Archived',
};

export const UPDATE_TYPE_LABELS: Record<
  CollectionEntry<'updates'>['data']['type'],
  string
> = {
  devlog: 'Devlog',
  launch: 'Launch',
  technical: 'Technical',
  milestone: 'Milestone',
};

export function sortProjects(
  projects: CollectionEntry<'projects'>[]
): CollectionEntry<'projects'>[] {
  return [...projects].sort((a, b) => {
    if (a.data.featured !== b.data.featured) {
      return a.data.featured ? -1 : 1;
    }
    if (a.data.featured && b.data.featured) {
      const orderA = a.data.featuredOrder ?? 99;
      const orderB = b.data.featuredOrder ?? 99;
      if (orderA !== orderB) return orderA - orderB;
    }
    if (b.data.year !== a.data.year) return b.data.year - a.data.year;
    return a.data.title.localeCompare(b.data.title);
  });
}

export function getProjectsForMember(
  projects: CollectionEntry<'projects'>[],
  memberId: string
): Array<{ project: CollectionEntry<'projects'>; role: string }> {
  const result: Array<{ project: CollectionEntry<'projects'>; role: string }> = [];
  for (const project of sortProjects(projects)) {
    const credit = project.data.members.find((m) => m.member.id === memberId);
    if (credit) {
      result.push({ project, role: credit.role });
    }
  }
  return result;
}
