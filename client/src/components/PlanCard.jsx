export default function PlanCard({ plan, onSubscribe }) {
  return <article className={`plan-card ${plan.featured ? 'featured-plan' : ''}`}>
    {plan.featured && <p className="badge">Best Mall Bundle</p>}
    <h2>{plan.name}</h2><p className="plan-price">{plan.price}</p><p>{plan.description}</p>
    <ul>{plan.features.map((f)=><li key={f}>✓ {f}</li>)}</ul>
    <button className="btn primary" onClick={() => onSubscribe(plan.key)}>{plan.cta}</button>
  </article>;
}
