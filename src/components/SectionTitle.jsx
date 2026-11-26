export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-5">
      <h2 className="section-title">{title}</h2>
      <div className="title-line" />
      {subtitle && <p className="text-muted mt-3">{subtitle}</p>}
    </div>
  );
}