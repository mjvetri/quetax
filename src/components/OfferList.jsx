export default function OfferList({ services }) {
  return (
    <ul className="offer-list">
      {services.map((s) => (
        <li key={s.name}><strong>{s.name}</strong><p>{s.text}</p></li>
      ))}
    </ul>
  );
}

