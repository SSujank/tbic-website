// Temporary: shown on every page until its owner builds it. Delete when all pages are done.
export default function PagePlaceholder({ title, owner }) {
  return (
    <section>
      <h1 className="h2">{title}</h1>
      <p className="text-muted">Placeholder page. Owner: {owner}.</p>
    </section>
  );
}
