import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="section">
      <div className="shell">
        <p className="kicker">Missing</p>
        <h1 className="h1 mt-3">This page is not here.</h1>
        <p className="lede mt-4">
          That route is not the home page or a case study.
        </p>
        <p className="mt-8">
          <Link href="/" className="btn btn-primary">
            Back to Prince Dubey
          </Link>
        </p>
      </div>
    </main>
  );
}
