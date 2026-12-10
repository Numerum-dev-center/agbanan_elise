
function StatCard({ title, value, description }) {
  return (
    <article className="stat-card">
      <h2 className="stat-card__title">
        {title}
      </h2>

      <p className="stat-card__value">
        <data value={value}>{value}</data>
      </p>

      <p className="stat-card__description">
        {description}
      </p>

    </article>
  );
}

export default StatCard;
