import PixelArrow from '../PixelArrow';
import { Link, useSearchParams } from 'react-router-dom';

import { getTopics, type Platform } from '../data/guideTopics';

export default function MotorGuide({ platform }: { platform: Platform }) {
  const [params] = useSearchParams();
  const topics = getTopics(platform);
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
          {active.Content ? <active.Content key={active.id} components={{ h1: 'h2', h2: 'h3' }} /> : <>
            <h2>{active.title}</h2>
            {active.paragraphs.map((part, index) => /^\d+\. /.test(part)
              ? <h3 key={index}>{part}</h3> : <p key={index}>{part}</p>)}
          </>}
          {active.sources.length > 0 && <footer><h3>Sources</h3>{active.sources.map(url =>
            <p key={url}><a href={url}>{new URL(url).pathname.split('/').filter(Boolean).pop()?.replace(/\.html$/, '') || new URL(url).hostname}</a></p>)}</footer>}
        </article>}
      </div>
    </main>
  );
}
