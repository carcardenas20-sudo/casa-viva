const coreAreas = [
  "Empresas",
  "Usuarios y permisos",
  "Clientes",
  "Proyectos",
  "Medidas",
  "Cotizaciones",
  "Produccion",
  "Productos configurables",
  "Motor de reglas",
  "Workflow",
  "Documentos",
  "Notificaciones",
];

const engines = [
  "Variables",
  "Formulas",
  "Condiciones",
  "Validaciones",
  "Listas de precios",
  "Margenes",
  "Comisiones",
  "Tiempos estimados",
];

const industries = [
  "Persianas y cortinas",
  "Ventanas y vidrios",
  "Puertas",
  "Cocinas integrales",
  "Closets y muebles",
  "Paneles solares",
  "Carpinteria metalica",
];

export default function HomePage() {
  return (
    <main className="shell">
      <section className="header">
        <p className="eyebrow">ERP Core</p>
        <h1>Plataforma configurable para fabricacion bajo pedido</h1>
        <p>
          El nucleo no depende de una industria especifica. Persianas,
          ventanas, cocinas, closets o paneles solares se modelan como
          configuraciones sobre los mismos procesos.
        </p>
      </section>

      <section className="grid" aria-label="Areas del nucleo ERP">
        {coreAreas.map((area) => (
          <article className="card" key={area}>
            <h2>{area}</h2>
          </article>
        ))}
      </section>

      <section className="panel">
        <div>
          <p className="eyebrow">Motor de reglas</p>
          <h2>Configuracion antes que codigo</h2>
          <p>
            Las industrias agregan atributos, formulas, validaciones y flujos
            sin modificar el nucleo del ERP.
          </p>
        </div>
        <ul>
          {engines.map((engine) => (
            <li key={engine}>{engine}</li>
          ))}
        </ul>
      </section>

      <section className="industries">
        <p className="eyebrow">Industrias configurables</p>
        <h2>Un mismo nucleo, multiples verticales</h2>
        <div className="chips">
          {industries.map((industry) => (
            <span key={industry}>{industry}</span>
          ))}
        </div>
      </section>
    </main>
  );
}
