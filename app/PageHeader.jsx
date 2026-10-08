export default function PageHeader({ eyebrow, title, lede }) {
  return (
    <section className="page-header">
      <div className="shell page-header__inner">
        {eyebrow ? <p className="page-header__eyebrow">{eyebrow}</p> : null}
        <h1 className="page-header__title">{title}</h1>
        {lede ? <p className="page-header__lede">{lede}</p> : null}
      </div>
    </section>
  );
}
