export default function StarRating({ value, max = 5 }) {
  const full = Math.floor(value);
  const partial = value - full >= 0.5;
  return (
    <span className="star-rating" aria-label={`Rating ${value} out of ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < full || (i === full && partial) ? 'star filled' : 'star'}>
          ★
        </span>
      ))}
    </span>
  );
}
