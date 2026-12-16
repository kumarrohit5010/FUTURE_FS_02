
const StatCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="stat-card">
      <div>
        <p>{title}</p>
        <h2>{value ?? 0}</h2>
      </div>

      <div
        className="stat-icon"
        style={{
          background: `${color}18`,
          color: color,
        }}
      >
        <Icon size={23} />
      </div>
    </div>
  );
};

export default StatCard;
