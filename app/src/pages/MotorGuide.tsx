import PixelArrow from '../PixelArrow';
import { Link, useSearchParams } from 'react-router-dom';

// Add one folder per topic with a Markdown note and an optional sources.txt.
const files = import.meta.glob<string>('../../../{Kraken,REV}/*/*.{md,txt}', {
  query: '?raw', import: 'default', eager: true,
});

export default function MotorGuide({ platform }: { platform: 'Kraken' | 'REV' }) {
  const [params] = useSearchParams();
  const topics = Object.entries(files)
    .filter(([path]) => path.startsWith(`../../../${platform}/`) && path.endsWith('.md'))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, note]) => {
      const folder = path.slice(0, path.lastIndexOf('/'));
      const [heading, ...lines] = note.trim().split(/\r?\n/);
      return {
        id: folder.slice(folder.lastIndexOf('/') + 1),
        title: heading.replace(/^#\s+/, ''),
        paragraphs: lines.join('\n').trim().split(/\n\s*\n/),
        sources: (files[folder + '/sources.txt'] ?? '').split(/\s+/).filter(url => /^https?:\/\//.test(url)),
      };
    });
  const active = topics.find(topic => topic.id === params.get('topic')) ?? topics[0];
  return (
    <main className="page-shell guide-page">
      <Link className="back-link" to="/"><PixelArrow direction="left" /> All guides</Link>
      <h1>{platform} motors</h1>
      <div className="topic-layout">
        <nav className="topic-nav" aria-label={platform + ' topics'}>
          {topics.map(topic => <Link key={topic.id} to={{ search: '?' + new URLSearchParams({ topic: topic.id }) }}
            aria-current={topic === active ? 'page' : undefined}>{topic.title}</Link>)}
        </nav>
        {active && <article className="content-panel topic-content">
          <h2>{active.title}</h2>
          {active.paragraphs.map((part, index) => /^\d+\. /.test(part)
            ? <h3 key={index}>{part}</h3> : <p key={index}>{part}</p>)}
          {active.sources.length > 0 && <footer><h3>Sources</h3>{active.sources.map(url =>
            <p key={url}><a href={url}>{new URL(url).pathname.split('/').filter(Boolean).pop()?.replace(/\.html$/, '') || new URL(url).hostname}</a></p>)}</footer>}
        </article>}
      </div>
    </main>
  );
}
