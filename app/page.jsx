export default function Home() {
  return (
    <main className="page">
      <header className="header">
        <h1>Makiling Botanic Garden</h1>
        <p>Interactive 3D map — click a tree or plant to learn about it.</p>
      </header>

      <section className="mapFrame">
        <iframe
          className="unityFrame"
          src="/build/index.html"
          title="Makiling Botanic Garden interactive map"
          allow="fullscreen"
        />
      </section>

      <footer className="footer">
        <p>Drag to pan · scroll to zoom · click a plant for details.</p>
      </footer>
    </main>
  );
}
