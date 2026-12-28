import { Link } from "next-view-transitions";

export default function NotFound() {
  return (
    <main className="message band">
      <div className="wrap">
        <h1>Page not found</h1>
        <Link href="/" className="btn">Back to home</Link>
      </div>
    </main>
  );
}
