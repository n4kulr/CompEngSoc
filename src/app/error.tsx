"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="message band">
      <div className="wrap">
        <h1>Something broke</h1>
        <button type="button" onClick={reset} className="btn">Try again</button>
      </div>
    </main>
  );
}
