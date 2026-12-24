import { CUSTOMERS } from "@/constants";

export function Customers() {
  return (
    <section className="section customers">
      <div className="wrap">
        <h2>Empresas que confían en nosotros</h2>
        <ul>
          {CUSTOMERS.map((c) => (
            <li key={c.name}>
              {c.website_url ? (
                <a href={c.website_url} target="_blank" rel="noopener noreferrer">{c.name}</a>
              ) : (
                c.name
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
