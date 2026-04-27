export default function Card({ title, description, icon }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
    }}>
      {icon && <div>{icon}</div>}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}