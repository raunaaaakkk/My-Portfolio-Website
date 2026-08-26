import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section text-center min-h-[70vh] flex flex-col items-center justify-center">
      <p className="font-mono text-primary text-sm mb-4">404</p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">Page not found</h1>
      <p className="text-muted mt-4 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link to="/" className="btn-primary mt-8">
        <ArrowLeft size={16} /> Back to Home
      </Link>
    </section>
  );
}
