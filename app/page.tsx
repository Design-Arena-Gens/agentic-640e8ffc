const resources = [
  {
    href: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E6%96%87%E5%AD%A6',
    label: '一起探索中文文化',
    emoji: '📚'
  },
  {
    href: 'https://www.youtube.com/results?search_query=%E4%B8%AD%E6%96%87%E9%9F%B3%E4%B9%90',
    label: '听一首中文歌',
    emoji: '🎧'
  }
];

export default function Home() {
  return (
    <main className="card">
      <h1 className="greeting">你好！</h1>
      <p className="subtitle">欢迎来到这个充满温度的中文问候页面。</p>
      <section className="actions">
        {resources.map((resource) => (
          <a key={resource.href} className="button" href={resource.href} target="_blank" rel="noopener noreferrer">
            <span aria-hidden>{resource.emoji}</span>
            {resource.label}
          </a>
        ))}
        <a className="button secondary" href="mailto:hello@example.com">
          <span aria-hidden>💌</span>
          给我们写信
        </a>
      </section>
      <p className="tagline">愿你的每一天都能被温柔以待</p>
    </main>
  );
}
