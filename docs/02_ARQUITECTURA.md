# 02 - Arquitectura del Sistema

## 1. Vision general

El sistema sera una plataforma SaaS B2B multi-tenant para fabricantes, distribuidores y comercializadores de productos fabricados a medida, iniciando por persianas, cortinas, toldos y productos relacionados.

El objetivo no es construir un cotizador aislado. El objetivo es construir un ERP modular que cubra el ciclo completo:

- Gestion comercial.
- Configuracion de producto.
- Cotizacion.
- Aprobacion.
- Produccion.
- Inventario.
- Despacho.
- Instalacion.
- Facturacion.
- Pagos.
- Garantias.
- Reportes.

La entidad central del negocio sera el Proyecto. Una cotizacion no debe ser el centro del sistema, sino una parte versionada dentro de un proyecto.

Decision principal:

- El Fabricante sera el tenant principal.
- El Distribuidor sera una organizacion comercial dentro del tenant del fabricante.
- El Cliente Final sera una entidad de negocio sin acceso directo al sistema.

Esta decision evita duplicar catalogos, costos, formulas y productos por distribuidor, manteniendo trazabilidad comercial y operativa.

---

## 2. Arquitectura

### 2.1 Estilo arquitectonico

La arquitectura recomendada para la primera etapa es un monolito modular con limites internos fuertes, aplicando Clean Architecture y principios de DDD.

No se recomienda iniciar con microservicios. El dominio todavia requiere descubrimiento, y partir prematuramente el sistema aumentaria la complejidad operacional, transaccional y de despliegue.

El monolito modular debe permitir evolucion futura a servicios independientes si algun modulo lo requiere por escala, criticidad o equipo.

### 2.2 Capas principales

El sistema se dividira en:

- Frontend.
- Backend API.
- Aplicacion.
- Dominio.
- Infraestructura.
- Persistencia.
- Integraciones externas.

### 2.3 Flujo de dependencia

Las dependencias deben apuntar hacia el dominio:

```text
Frontend
  -> Backend API
      -> Application Use Cases
          -> Domain
      -> Infrastructure
          -> Database
          -> External Services
```

El dominio no debe depender de frameworks, base de datos, controladores HTTP, librerias de UI ni servicios externos.

---

## 3. Frontend

### 3.1 Objetivo

El frontend debe permitir que diferentes perfiles trabajen sobre la misma informacion con vistas distintas segun rol, permisos y alcance.

Ejemplos:

- El vendedor ve clientes, oportunidades, medidas y cotizaciones.
- El fabricante ve produccion, materiales, calidad y despacho.
- El instalador ve agenda, direccion, productos y evidencias.
- El gerente ve indicadores, pipeline, ventas y rentabilidad.

### 3.2 Aplicaciones previstas

Primera etapa:

- Web App administrativa.
- Portal de fabricante.
- Portal de distribuidor.
- Vistas operativas para produccion e instalacion.

Etapas futuras:

- App movil para medidores.
- App movil para instaladores.
- Portal externo para distribuidores enterprise.
- API publica.

### 3.3 Principios de frontend

- UI basada en permisos.
- Componentes reutilizables.
- Layout por contexto operativo.
- Formularios dinamicos para productos configurables.
- Tablas y filtros para operacion ERP.
- Separacion entre estado de UI y reglas de negocio.
- Internacionalizacion desde el inicio.
- Preparacion para multiples monedas y formatos regionales.

### 3.4 Modulos visuales iniciales

- Dashboard.
- CRM.
- Proyectos.
- Visitas tecnicas.
- Medidas.
- Cotizaciones.
- Catalogos.
- Precios.
- Produccion.
- Inventario.
- Instalacion.
- Facturacion.
- Garantias.
- Configuracion.

---

## 4. Backend

### 4.1 Responsabilidad

El backend sera responsable de:

- Autenticacion.
- Autorizacion.
- Resolucion de tenant.
- Casos de uso.
- Validaciones de negocio.
- Persistencia.
- Eventos internos.
- Generacion de documentos.
- Integraciones.
- Auditoria.

### 4.2 Organizacion por capas

Cada modulo debe organizarse con una separacion similar a:

```text
module
  domain
  application
  infrastructure
  interfaces
```

Responsabilidades:

- `domain`: entidades, value objects, agregados, reglas, eventos de dominio.
- `application`: casos de uso, comandos, queries, DTOs de aplicacion.
- `infrastructure`: repositorios concretos, adaptadores externos, persistencia.
- `interfaces`: controladores HTTP, presenters, validacion de entrada.

### 4.3 Modulos backend principales

- Platform.
- Identity and Access.
- Tenancy.
- Organizations.
- Catalog.
- Pricing.
- Calculation Engine.
- CRM.
- Projects.
- Measurements.
- Quotes.
- Production.
- Inventory.
- Dispatch.
- Installation.
- Billing.
- Payments.
- Warranty.
- Documents.
- Notifications.
- Reporting.
- Audit.

---

## 5. Base de datos

### 5.1 Enfoque recomendado

Usar una base de datos relacional como persistencia principal. Un ERP requiere consistencia, relaciones fuertes, transacciones, integridad referencial y consultas complejas.

La base de datos debe soportar:

- Transacciones.
- Indices compuestos por tenant.
- Auditoria.
- Versionamiento.
- Consultas por proyecto.
- Consultas financieras.
- Reportes operativos.

### 5.2 Multi-tenant en datos

Todas las tablas operativas deben incluir `tenant_id`.

Las entidades que pertenecen a un distribuidor, sucursal o canal deben incluir tambien un identificador de organizacion comercial, por ejemplo `commercial_organization_id`.

Regla:

- `tenant_id` aisla fabricantes.
- `commercial_organization_id` aisla distribuidores, sucursales o canales de venta dentro del fabricante.

### 5.3 Datos canonicos vs snapshots

No se debe duplicar informacion activa. Deben existir fuentes canonicas:

- Producto: catalogo del fabricante.
- Costo: lista de costos del fabricante.
- Precio: lista de precios versionada.
- Cliente: CRM.
- Proyecto: modulo de proyectos.
- Medidas: modulo de mediciones.

Si se emite un documento o se aprueba una cotizacion, debe guardarse snapshot.

Snapshots necesarios:

- Cotizacion enviada.
- Cotizacion aprobada.
- Formula usada.
- Lista de precios usada.
- Impuestos aplicados.
- Datos fiscales del emisor.
- Datos fiscales del cliente.
- Documento PDF emitido.

### 5.4 Componentes de persistencia

- Base relacional transaccional.
- Object storage para documentos, imagenes y evidencias.
- Cache para permisos, catalogos publicados y listas de precios vigentes.
- Cola de jobs para notificaciones, documentos e integraciones.
- Repositorio analitico futuro para BI y reportes pesados.

---

## 6. Comunicacion entre modulos

### 6.1 Comunicacion sincronica

Dentro del monolito modular, los casos de uso pueden coordinar operaciones entre modulos mediante interfaces de aplicacion bien definidas.

Ejemplo:

- Quotes solicita al Calculation Engine un resultado.
- Quotes consulta Pricing para una lista vigente.
- Production crea una orden a partir de una cotizacion aprobada.

Los modulos no deben acceder directamente a tablas internas de otros modulos.

### 6.2 Comunicacion asincronica

Los eventos de dominio deben usarse para desacoplar reacciones.

Eventos recomendados:

- ProjectCreated.
- SiteVisitScheduled.
- MeasurementsApproved.
- QuoteCalculated.
- QuoteSent.
- QuoteApproved.
- DepositReceived.
- ProductionOrderCreated.
- ProductionCompleted.
- QualityApproved.
- DispatchScheduled.
- InstallationCompleted.
- InvoiceIssued.
- PaymentReceived.
- WarrantyActivated.
- ProjectClosed.

### 6.3 Regla de oro

Un modulo puede reaccionar a eventos de otro modulo, pero no debe duplicar su estado principal.

Ejemplo:

- Produccion puede reaccionar a `QuoteApproved`.
- Produccion no debe copiar todo el proyecto ni todo el cliente.

---

## 7. Seguridad

### 7.1 Principios

La seguridad debe ser parte del modelo desde el inicio, no una capa agregada al final.

Principios:

- Denegar por defecto.
- Acceso minimo necesario.
- Aislamiento por tenant.
- Auditoria de acciones sensibles.
- Permisos contextuales.
- Separacion entre autenticacion y autorizacion.
- Proteccion de costos, margenes y datos comerciales.

### 7.2 Autenticacion

El sistema debe soportar:

- Login con correo y contrasena.
- Invitaciones de usuario.
- Recuperacion de contrasena.
- MFA en etapas posteriores.
- Sesiones seguras.
- Tokens con contexto de tenant y organizacion activa.

### 7.3 Auditoria

Acciones auditables:

- Cambios de costos.
- Cambios de precios.
- Publicacion de formulas.
- Aprobacion de descuentos.
- Aprobacion de cotizaciones.
- Emision de facturas.
- Anulacion de documentos.
- Cambio de estado de produccion.
- Cierre de proyecto.
- Acceso de soporte plataforma.

Cada evento de auditoria debe registrar:

- Tenant.
- Organizacion.
- Usuario.
- Rol.
- Accion.
- Entidad.
- Valores relevantes.
- Fecha.
- Origen de la solicitud.

---

## 8. Multi Tenant

### 8.1 Modelo seleccionado

El Fabricante es el tenant.

Dentro del tenant existen organizaciones comerciales:

- Venta directa del fabricante.
- Distribuidores.
- Sucursales.
- Aliados comerciales.

Esta decision permite que el fabricante mantenga control sobre catalogos, formulas, costos, produccion e inventario, mientras los distribuidores gestionan su operacion comercial con identidad propia.

### 8.2 Aislamiento

El aislamiento debe aplicarse en:

- Middleware de request.
- Casos de uso.
- Repositorios.
- Consultas.
- Politicas de permisos.
- Auditoria.
- Pruebas automatizadas.

### 8.3 Estrategia de base de datos

Estrategia inicial recomendada:

- Base compartida.
- Esquema compartido.
- `tenant_id` obligatorio.
- Indices por `tenant_id`.
- Politicas de acceso centralizadas.

Estrategia futura para clientes enterprise:

- Base dedicada por tenant grande.
- Particionamiento por tenant.
- Replica analitica dedicada.

No se debe empezar con base dedicada por tenant salvo que exista una exigencia contractual o regulatoria.

---

## 9. Motor de permisos

### 9.1 Modelo hibrido

El motor de permisos debe combinar:

- RBAC: permisos por rol.
- ABAC: permisos por atributos y condiciones.
- Scopes: alcance por tenant, organizacion, sucursal, equipo o propietario.

### 9.2 Ejemplo de decision de permiso

Una accion no se decide solo preguntando "el usuario tiene este rol".

Debe evaluarse:

- Que accion quiere ejecutar.
- Sobre que recurso.
- En que tenant.
- En que organizacion comercial.
- En que estado esta el proyecto.
- Si el usuario pertenece al equipo.
- Si el dato contiene costo o margen.
- Si requiere aprobacion.

### 9.3 Permisos sensibles

Permisos que deben ser explicitos:

- Ver costo fabricante.
- Modificar costo fabricante.
- Ver margen distribuidor.
- Modificar margen distribuidor.
- Aprobar descuento.
- Publicar lista de precios.
- Publicar formula.
- Aprobar cotizacion.
- Crear orden de produccion.
- Emitir factura.
- Anular factura.
- Ver clientes de otro distribuidor.
- Acceder en modo soporte.

### 9.4 Roles base

- Administrador Plataforma.
- Administrador Fabricante.
- Administrador Distribuidor.
- Gerente Comercial.
- Vendedor.
- Medidor.
- Supervisor.
- Operario Fabricante.
- Instalador.
- Auxiliar Administrativo.

Los roles deben ser plantillas configurables por tenant, no constantes rigidas imposibles de adaptar.

---

## 10. Escalabilidad

### 10.1 Escalabilidad funcional

La arquitectura debe soportar nuevos sectores de productos fabricados a medida, no solo persianas.

Para lograrlo:

- Separar catalogo tecnico de catalogo comercial.
- Usar motor de producto configurable.
- Versionar formulas.
- Modelar atributos de producto extensibles.
- Mantener modulos genericos cuando aplique.

### 10.2 Escalabilidad tecnica

Medidas iniciales:

- Monolito modular.
- Jobs asincronicos.
- Cache para lecturas frecuentes.
- Indices por tenant y estado.
- Paginacion obligatoria.
- Generacion de documentos fuera del request principal.

Medidas futuras:

- Separar motor de calculo si requiere escala propia.
- Separar documentos si consume muchos recursos.
- Separar reportes en base analitica.
- Separar facturacion si requiere integraciones por pais.

### 10.3 Escalabilidad organizacional

Los limites de modulo deben permitir que equipos distintos trabajen sin pisarse:

- Equipo Catalogo y Calculo.
- Equipo Comercial.
- Equipo Operaciones.
- Equipo Finanzas.
- Equipo Plataforma.

---

## 11. Tecnologias

### 11.1 Criterios de seleccion

Las tecnologias deben elegirse por:

- Madurez.
- Ecosistema.
- Soporte para SaaS.
- Buen soporte de testing.
- Integracion con bases relacionales.
- Productividad del equipo.
- Facilidad de contratacion.
- Observabilidad.
- Capacidad de evolucion.

### 11.2 Stack recomendado

Frontend:

- React o Next.js.
- TypeScript.
- Componentes reutilizables.
- Internacionalizacion.
- Cliente API tipado.

Backend:

- Node.js con TypeScript y NestJS, o .NET, o Java Spring Boot.
- Arquitectura modular.
- Validacion robusta de entrada.
- Jobs asincronicos.
- OpenAPI.

Base de datos:

- PostgreSQL como base principal.
- Redis para cache.
- Object storage compatible con S3.

Infraestructura:

- Contenedores.
- CI/CD.
- Observabilidad con logs, metricas y trazas.
- Feature flags.

Decision sugerida si el equipo aun no tiene stack definido:

- TypeScript end-to-end con Next.js en frontend y NestJS en backend.

Razon:

- Reduce cambio de contexto.
- Permite compartir tipos si se controla bien.
- Tiene buen ecosistema SaaS.
- NestJS encaja bien con modulos, inyeccion de dependencias y arquitectura limpia.

---

## 12. Diagrama textual

```text
                             SaaS Platform
                                  |
                                  v
                              Tenants
                         (Fabricantes)
                                  |
                                  v
                  Commercial Organizations
        (Venta directa, distribuidores, sucursales)
                                  |
                                  v
                              Projects
                                  |
        -------------------------------------------------
        |          |          |          |              |
        v          v          v          v              v
      CRM     Measurements  Quotes   Production      Billing
        |          |          |          |              |
        v          v          v          v              v
   Customers   Openings   QuoteItems  WorkOrders     Invoices
                              |
                              v
                    Calculation Engine
                              |
                              v
               Catalog + Pricing + Formula Versions
                              |
                              v
                  Documents / Audit / Notifications
```

Flujo simplificado:

```text
Prospecto
  -> Cliente
  -> Proyecto
  -> Visita Tecnica
  -> Medidas
  -> Cotizacion
  -> Aprobacion
  -> Anticipo
  -> Produccion
  -> Calidad
  -> Despacho
  -> Instalacion
  -> Facturacion
  -> Garantia
  -> Cierre
```

---

## 13. Principios SOLID

### 13.1 Single Responsibility Principle

Cada modulo debe tener una responsabilidad clara.

Ejemplo:

- Pricing calcula condiciones comerciales.
- Calculation Engine resuelve formulas tecnicas y comerciales.
- Quotes versiona y aprueba ofertas.
- Production gestiona fabricacion.

Una clase o caso de uso no debe mezclar cotizacion, inventario, facturacion y envio de correos.

### 13.2 Open Closed Principle

El sistema debe poder extender productos, reglas, formulas y condiciones sin modificar codigo central constantemente.

Ejemplo:

- Nuevas formulas deben agregarse por configuracion versionada.
- Nuevos tipos de descuento deben agregarse como politicas.
- Nuevas integraciones deben agregarse como adaptadores.

### 13.3 Liskov Substitution Principle

Las abstracciones deben poder reemplazarse sin romper el sistema.

Ejemplo:

- Un proveedor de facturacion electronica debe poder reemplazarse por otro.
- Un generador de documentos debe poder cambiarse sin alterar Quotes.

### 13.4 Interface Segregation Principle

Los modulos no deben depender de interfaces grandes.

Ejemplo:

- Quotes no necesita toda la API de Catalog, solo lectura de productos publicables y configuraciones permitidas.
- Installation no necesita conocer margenes ni costos.

### 13.5 Dependency Inversion Principle

Los casos de uso deben depender de abstracciones, no de implementaciones concretas.

Ejemplo:

- Billing depende de una interfaz de proveedor de factura electronica.
- Documents depende de una interfaz de almacenamiento.
- Notifications depende de una interfaz de envio.

---

## 14. DDD

### 14.1 Bounded Contexts

Bounded contexts propuestos:

- Platform.
- Identity and Access.
- Tenancy.
- Commercial Organizations.
- Catalog.
- Pricing.
- Calculation.
- CRM.
- Projects.
- Measurements.
- Quotes.
- Production.
- Inventory.
- Dispatch and Installation.
- Billing and Payments.
- Warranty.
- Documents.
- Reporting.
- Audit.

### 14.2 Agregado central

El agregado central del negocio sera Project.

Project coordina el ciclo completo, pero no debe contener toda la logica interna de cada modulo. Debe referenciar procesos relacionados y exponer estado global.

### 14.3 Agregados principales

- Tenant.
- CommercialOrganization.
- Product.
- PriceList.
- Formula.
- Customer.
- Project.
- MeasurementSet.
- Quote.
- ProductionOrder.
- InventoryMovement.
- InstallationOrder.
- Invoice.
- Payment.
- Warranty.

### 14.4 Value Objects

Value objects recomendados:

- Money.
- Currency.
- Measurement.
- Dimension.
- Percentage.
- Address.
- TaxId.
- PhoneNumber.
- Email.
- DateRange.
- ProductOption.
- FormulaExpression.

### 14.5 Eventos de dominio

Los eventos representan hechos del negocio, no comandos tecnicos.

Ejemplos:

- QuoteApproved.
- ProductionOrderCreated.
- PaymentReceived.
- InstallationCompleted.
- WarrantyActivated.

---

## 15. Clean Architecture

### 15.1 Regla principal

El dominio debe ser independiente de:

- Framework web.
- ORM.
- Base de datos.
- Proveedor de correo.
- Proveedor de facturacion.
- Generador PDF.
- Librerias de UI.

### 15.2 Capas

```text
Domain
  Entities
  Value Objects
  Domain Services
  Domain Events

Application
  Use Cases
  Commands
  Queries
  Ports
  DTOs

Infrastructure
  Repositories
  External Providers
  Persistence Mappers
  Jobs

Interfaces
  HTTP Controllers
  API Contracts
  Presenters
```

### 15.3 Beneficios

- Reglas de negocio testeables.
- Menor acoplamiento.
- Cambios tecnologicos menos costosos.
- Modulos mas faciles de mantener.
- Preparacion para extraer servicios en el futuro.

---

## 16. Estructura de carpetas propuesta

Estructura conceptual, no implementacion:

```text
docs/
  01_VISION.md
  02_ARQUITECTURA.md
  03_DOMINIO.md
  04_MODULOS.md
  05_PERMISOS.md
  06_DATOS.md

apps/
  web/
  mobile/

services/
  api/

packages/
  shared/
  ui/
  config/

services/api/src/
  modules/
    platform/
    identity/
    tenancy/
    organizations/
    catalog/
    pricing/
    calculation/
    crm/
    projects/
    measurements/
    quotes/
    production/
    inventory/
    dispatch/
    installation/
    billing/
    payments/
    warranty/
    documents/
    notifications/
    reporting/
    audit/
  shared/
    domain/
    application/
    infrastructure/
    interfaces/
```

Cada modulo backend deberia seguir esta estructura:

```text
module-name/
  domain/
    entities/
    value-objects/
    events/
    services/
  application/
    commands/
    queries/
    use-cases/
    ports/
  infrastructure/
    persistence/
    repositories/
    adapters/
  interfaces/
    http/
    dto/
```

Razon:

- Facilita Clean Architecture.
- Hace visibles los limites de dominio.
- Evita que controladores contengan reglas de negocio.
- Permite mover modulos a servicios separados en el futuro.

---

## 17. Limites entre modulos

### 17.1 Catalog vs Pricing

Catalog define que se vende y como se configura tecnicamente.

Pricing define cuanto cuesta y bajo que condiciones comerciales.

No deben mezclarse porque un producto puede existir sin estar disponible comercialmente, y un precio puede cambiar sin cambiar el producto.

### 17.2 Pricing vs Calculation

Pricing administra listas, margenes, descuentos, monedas e impuestos.

Calculation ejecuta formulas y reglas para obtener cantidades, componentes y resultados calculados.

Se comunican porque el calculo puede requerir precios, pero no son el mismo modulo.

### 17.3 Quotes vs Projects

Project es el ciclo completo.

Quote es una version comercial dentro del proyecto.

Un proyecto puede tener varias cotizaciones y versiones.

### 17.4 Production vs Inventory

Production gestiona ordenes, tareas y calidad.

Inventory gestiona existencias, reservas y movimientos.

Produccion consume inventario, pero no debe ser dueno del inventario.

### 17.5 Billing vs Payments

Billing emite documentos fiscales y cuentas por cobrar.

Payments registra recaudos, anticipos y saldos.

Deben estar relacionados, pero separados para soportar pagos parciales, anticipos y facturacion por etapas.

---

## 18. Decisiones y razones

| Decision | Razon |
| --- | --- |
| Fabricante como tenant | El fabricante controla catalogo, costos, formulas y produccion. |
| Distribuidor como organizacion comercial | Evita duplicar tenants y permite identidad comercial propia. |
| Proyecto como centro | Refleja el ciclo real del negocio de inicio a cierre. |
| Monolito modular inicial | Reduce complejidad y mantiene limites claros. |
| Base relacional | ERP requiere consistencia y relaciones fuertes. |
| Eventos internos | Desacoplan modulos sin duplicar estado. |
| Motor de permisos hibrido | RBAC simple no alcanza para multi-tenant B2B. |
| Formulas versionadas | Permiten trazabilidad y cambios sin romper cotizaciones historicas. |
| Snapshots en documentos | Protegen historia comercial, fiscal y legal. |
| Clean Architecture | Mantiene dominio independiente de tecnologia. |

---

## 19. Criterios de aprobacion de arquitectura

Antes de escribir codigo, se debe aprobar:

- Modelo de tenant.
- Modelo fabricante-distribuidor.
- Proyecto como entidad central.
- Modulos iniciales.
- Limites entre Catalog, Pricing, Calculation y Quotes.
- Modelo de permisos.
- Estrategia de base de datos.
- Stack tecnologico inicial.
- Estructura de carpetas.

Solo despues de esta aprobacion se debe iniciar la implementacion.
