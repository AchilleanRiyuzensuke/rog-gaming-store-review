
export default function ProductLoading() {
  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="h-8 w-64 rounded bg-surface" />

        <div className="mt-6 h-5 w-40 rounded bg-surface" />

        <div className="mt-8 h-64 rounded-lg bg-surface" />
      </div>
    </main>
  );
}
