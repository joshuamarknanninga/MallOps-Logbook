export default function ChecklistCard({ title, items }) {
  return <article className="panel hover"><h3>{title}</h3><ul>{items.map((i)=><li key={i}>✓ {i}</li>)}</ul></article>;
}
