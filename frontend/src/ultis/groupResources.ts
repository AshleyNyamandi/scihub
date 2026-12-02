import type { AcademicLevel, Resource, Subject } from "../types/types";


export interface GroupedYearBucket {
  yearLabel: string;
  papers: Resource[];
  standaloneSchemes: Resource[];
}

export interface GroupedSubjectTree {
  years: GroupedYearBucket[];
  notes: Resource[];
  schemesByParentId: Record<string, Resource[]>;
}

export type GroupedResourceTree = Partial<
  Record<AcademicLevel, Partial<Record<Subject, GroupedSubjectTree>>>
>;

export const groupResourcesByHierarchy = (resources: Resource[]): GroupedResourceTree => {
  const schemesByParentId: Record<string, Resource[]> = {};
  const unlinkedSchemes: Resource[] = [];

  for (const item of resources) {
    if (item.type === 'marking_scheme') {
      const parentId =
        typeof item.linkedPaperId === 'string' ? item.linkedPaperId : item.linkedPaperId?._id;
      if (parentId) {
        schemesByParentId[parentId] = [...(schemesByParentId[parentId] || []), item];
      } else {
        unlinkedSchemes.push(item);
      }
    }
  }

  const tree: GroupedResourceTree = {};
  const yearBucketsMap = new Map<string, GroupedYearBucket>();

  const ensureSubjectNode = (level: AcademicLevel, subject: Subject): GroupedSubjectTree => {
    if (!tree[level]) tree[level] = {};
    if (!tree[level]![subject]) {
      tree[level]![subject] = {
        years: [],
        notes: [],
        schemesByParentId,
      };
    }
    return tree[level]![subject]!;
  };

  const ensureYearBucket = (
    level: AcademicLevel,
    subject: Subject,
    yearLabel: string
  ): GroupedYearBucket => {
    const subjectNode = ensureSubjectNode(level, subject);
    const key = `${level}::${subject}::${yearLabel}`;
    let bucket = yearBucketsMap.get(key);
    if (!bucket) {
      bucket = { yearLabel, papers: [], standaloneSchemes: [] };
      yearBucketsMap.set(key, bucket);
      subjectNode.years.push(bucket);
    }
    return bucket;
  };

  for (const item of resources) {
    const node = ensureSubjectNode(item.level, item.subject);

    if (item.type === 'note') {
      node.notes.push(item);
    } else if (item.type === 'past_paper' || item.type === 'revision_question') {
      const yearLabel = item.year ? `Year ${item.year}` : 'Undated';
      ensureYearBucket(item.level, item.subject, yearLabel).papers.push(item);
    }
  }

  for (const scheme of unlinkedSchemes) {
    const yearLabel = scheme.year ? `Year ${scheme.year}` : 'General Schemes';
    ensureYearBucket(scheme.level, scheme.subject, yearLabel).standaloneSchemes.push(scheme);
  }

  // Sort years descending (newest exam year first)
  for (const level of Object.keys(tree) as AcademicLevel[]) {
    for (const subject of Object.keys(tree[level]!) as Subject[]) {
      tree[level]![subject]!.years.sort((a, b) => b.yearLabel.localeCompare(a.yearLabel));
    }
  }

  return tree;
};