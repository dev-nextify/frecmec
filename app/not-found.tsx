import Link from "next/link";

export default function NotFound() {
  return (
    <section className="opening not-found">
      <div className="wrap">
        <h1>Esta página no existe</h1>
        <p>Puede que el enlace haya cambiado. Los servicios del taller siguen aquí.</p>
        <Link href="/servicios" className="btn btn-green">Ver servicios</Link>
      </div>
    </section>
  );
}
