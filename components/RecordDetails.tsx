export function TypeBadge({ type }: { type: string }) {
  return <span className="type-badge" data-type={type}>{type}</span>;
}

export function RecordDetails({ tools, bullets }: { tools: string[]; bullets: string[] }) {
  return <>
    <ul className="tool-list" aria-label="Tools">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
    <ul className="impact-list">{bullets.map(line => <li key={line}>{line}</li>)}</ul>
  </>;
}
