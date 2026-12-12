import "./App.css";

function App() {
  return (
    <>
      <div className="min-h-screen bg-canvas text-primary">
        <section className="rounded-xl border border-border bg-surface p-6">
          <h1 className="font-display text-2xl">Resume Analyzer</h1>

          <p className="text-secondary">Understand your resume and identify skill gaps.</p>

          <button className="rounded-lg bg-brand-accent px-5 py-3">Start Analysis</button>
        </section>
      </div>
    </>
  );
}

export default App;
