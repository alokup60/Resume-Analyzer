import "./App.css";

function App() {
  return (
    <>
      <main className="min-h-screen bg-canvas text-primary">
        <section className="rounded-xl border border-border-subtle bg-surface p-6">
          <h1 className="font-display text-2xl">Resume Analyzer</h1>

          <p className="text-secondary">Understand your resume and identify skill gaps.</p>

          <button className="rounded-lg bg-brand-primary px-5 py-3 text-white dark:bg-brand-accent dark:text-ink">
            Start Analysis
          </button>
        </section>
      </main>
    </>
  );
}

export default App;
