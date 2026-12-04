import type { ComponentType } from 'react';

// Each topic folder can contain one .md or .mdx lesson and an optional sources.txt.
const files = import.meta.glob<string>('../../../guides/{Kraken,REV}/*/*.{md,mdx,txt}', {
  query: '?raw', import: 'default', eager: true,
});
// Each platform's order.txt lists topic folder names in sidebar order.
const orderFiles = import.meta.glob<string>('../../../guides/{Kraken,REV}/order.txt', {
  query: '?raw', import: 'default', eager: true,
});
// MDX files are also compiled into React components by Vite.
const interactiveLessons = import.meta.glob<ComponentType<{ components?: Record<string, string> }>>(
  '../../../guides/{Kraken,REV}/*/*.mdx', { import: 'default', eager: true },
);

export type Platform = 'Kraken' | 'REV';

export function getTopics(platform: Platform) {
  const order = (orderFiles[`../../../guides/${platform}/order.txt`] ?? '')
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean);

  // Unlisted topics appear last, in alphabetical order.
  function topicPosition(id: string) {
    const index = order.indexOf(id);
    return index === -1 ? order.length : index;
  }

  const topics = Object.entries(files)
    .filter(([path]) => path.startsWith(`../../../guides/${platform}/`) && /\.mdx?$/.test(path))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, note]) => {
      const folder = path.slice(0, path.lastIndexOf('/'));
      const [heading, ...lines] = note.trim().split(/\r?\n/);
      return {
        id: folder.slice(folder.lastIndexOf('/') + 1),
        title: heading.replace(/^#\s+/, ''),
        Content: interactiveLessons[path],
        paragraphs: lines.join('\n').trim().split(/\n\s*\n/),
        sources: (files[folder + '/sources.txt'] ?? '').split(/\s+/).filter(url => /^https?:\/\//.test(url)),
      };
    })
    .sort((a, b) => topicPosition(a.id) - topicPosition(b.id));

  // A heading in order.txt starts a section. Folder names below it are its lessons.
  let heading = 'Lessons';
  const sectionByTopic = new Map<string, string>();
  for (const line of order) {
    if (line.startsWith('# ')) heading = line.slice(2).trim();
    else sectionByTopic.set(line, heading);
  }
  const sections = new Map<string, typeof topics>();
  for (const topic of topics) {
    const name = sectionByTopic.get(topic.id) ?? 'More lessons';
    const group = sections.get(name) ?? [];
    group.push(topic);
    sections.set(name, group);
  }
  return Array.from(sections, ([name, lessons]) => ({ name, lessons }));
}
