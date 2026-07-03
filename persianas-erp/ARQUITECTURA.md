# Arquitectura del Sistema - Persianas ERP

## 1. Propósito del Documento

Este documento define la arquitectura funcional, técnica y de dominio para una plataforma SaaS B2B multi-tenant orientada a fabricantes, distribuidores y comercializadores de persianas, cortinas, toldos y productos relacionados.

El sistema no debe entenderse como un cotizador. Debe entenderse como un ERP modular donde el centro operativo es el proyecto del cliente final, y donde cotización, producción, instalación, facturación, pagos, documentos y garantías son componentes relacionados a ese proyecto.

---

## 2. Entendimiento del Negocio

### 2.1 Actores Principales

#### Fabricante

El fabricante es el propietario del tenant y de la oferta base de productos. Define catálogos, colecciones, materiales, accesorios, motores, reglas técnicas, fórmulas de cálculo, costos base, listas de precios y distribuidores autorizados.

Puede operar bajo dos modelos comerciales:

- Venta directa al cliente final.
- Venta indirecta a través de distribuidores.

El fabricante necesita control sobre:

- Costos reales.
- Márgenes mayoristas.
- Catálogo maestro.
- Producción.
- Inventario.
- Calidad.
- Despachos.
- Relación con distribuidores.
- Indicadores de negocio.

#### Distribuidor

El distribuidor es una empresa que comercializa productos del fabricante. Opera dentro del tenant del fabricante, pero tiene identidad comercial propia.

El distribuidor necesita:

- Logo y datos de empresa propios.
- Usuarios y vendedores propios.
- Clientes propios.
- Márgenes propios.
- Documentos con su marca.
- Listas comerciales propias.
- Descuentos autorizados.
- Visibilidad limitada al costo del fabricante.

El distribuidor no debe modificar el costo base del fabricante. Su operación comercial debe derivarse del catálogo autorizado, pero puede aplicar reglas comerciales propias sobre ese catálogo.

#### Cliente Final

El cliente final es el comprador del producto o servicio. No accede al sistema.

Recibe:

- Cotizaciones.
- Facturas.
- Comprobantes.
- Garantías.
- Documentos de instalación.

El cliente final debe existir como entidad de negocio, pero no como usuario autenticado.

---

## 3. Principio Central del Dominio

El sistema gira alrededor del Proyecto.

Un proyecto representa el ciclo completo de una oportunidad comercial y operativa para un cliente final. No debe duplicarse información por módulo. Cada área del ERP consulta, modifica o enriquece el mismo proyecto desde una perspectiva distinta.

Ejemplo:

- El vendedor ve oportunidad, precios, cotización, negociación y pagos esperados.
- Producción ve medidas aprobadas, materiales, fórmulas, órdenes y estado de fabricación.
- Instalación ve dirección, agenda, productos a instalar, evidencias y cierre.
- Finanzas ve facturación, pagos, anticipos, saldos y cartera.
- Gerencia ve indicadores agregados, rentabilidad y estado del pipeline.

---

## 4. Modelo Comercial

### 4.1 Relación Fabricante - Distribuidor

El fabricante configura el catálogo maestro y decide qué distribuidores pueden vender qué productos, bajo qué condiciones comerciales y con qué restricciones.

El distribuidor no copia productos. Accede a productos autorizados del fabricante mediante relaciones de disponibilidad comercial.

Esto permite:

- Cambiar un producto desde el fabricante sin replicarlo manualmente.
- Mantener trazabilidad del costo real.
- Permitir precios comerciales distintos por distribuidor.
- Evitar catálogos duplicados.
- Controlar permisos de venta por línea, colección, ciudad, país o canal.

### 4.2 Relación Distribuidor - Cliente Final

El distribuidor gestiona su propia relación comercial con clientes finales. Sus clientes pueden ser privados frente a otros distribuidores.

El fabricante puede requerir visibilidad limitada o total según el contrato comercial:

- Visibilidad operativa: necesaria si fabrica, despacha o instala.
- Visibilidad financiera: opcional según si factura el fabricante o el distribuidor.
- Visibilidad comercial: restringida si el cliente pertenece al distribuidor.

### 4.3 Venta Directa del Fabricante

El fabricante también puede operar como canal directo. Para evitar excepciones en el modelo, el fabricante debe poder tener una "unidad comercial directa" similar a un distribuidor interno.

Recomendación: modelar todo canal de venta como una Organización Comercial.

Tipos de organización comercial:

- Fabricante directo.
- Distribuidor externo.
- Sucursal.
- Aliado comercial.

Esto evita lógica especial para venta directa.

---

## 5. Riesgos de Arquitectura

### 5.1 Confundir Tenant con Distribuidor

Riesgo: tratar a cada distribuidor como tenant independiente puede duplicar catálogos, romper trazabilidad de costos y complicar producción centralizada.

Decisión recomendada: el tenant principal es el fabricante. Los distribuidores son organizaciones comerciales dentro del tenant, con aislamiento lógico, permisos, marca y reglas comerciales propias.

### 5.2 Convertir el Sistema en un Cotizador

Riesgo: empezar por cotizaciones como entidad central haría difícil crecer hacia producción, instalación, pagos y garantías.

Decisión recomendada: el agregado central debe ser Proyecto. La cotización es una versión comercial dentro del proyecto.

### 5.3 Duplicación de Productos

Riesgo: copiar productos del fabricante al distribuidor para permitir precios propios.

Decisión recomendada: productos, materiales y fórmulas pertenecen al fabricante. El distribuidor configura reglas comerciales, listas de precios, márgenes y descuentos referenciando esos productos.

### 5.4 Fórmulas Rígidas en Código

Riesgo: cada producto puede tener reglas de cálculo diferentes por material, ancho, alto, motor, instalación, desperdicio, empaque, moneda, impuesto o canal.

Decisión recomendada: construir un motor de cálculo configurable, versionado y auditable. Las fórmulas no deben vivir como lógica fija dentro de controladores o pantallas.

### 5.5 Permisos Simples Insuficientes

Riesgo: RBAC básico por rol no alcanza para aislar distribuidores, costos, precios, proyectos y operaciones.

Decisión recomendada: combinar RBAC, ABAC y scoping por tenant, organización comercial, sucursal, rol y ownership.

### 5.6 Multi-Tenant Débil

Riesgo: fugas de datos entre fabricantes o entre distribuidores.

Decisión recomendada: todas las entidades operativas deben tener `tenant_id`; las entidades comerciales sensibles deben tener además `organization_id`, `channel_id` o scopes equivalentes. El aislamiento debe reforzarse en aplicación, base de datos, auditoría y pruebas.

### 5.7 Falta de Versionamiento

Riesgo: cotizaciones antiguas cambian si cambia el precio, fórmula, impuesto o producto.

Decisión recomendada: versionar catálogos, listas de precio, fórmulas y cotizaciones. Una cotización aprobada debe conservar snapshot comercial, técnico y financiero.

### 5.8 Complejidad de Facturación Electrónica

Riesgo: facturación electrónica varía por país, proveedor, moneda, impuestos y emisor.

Decisión recomendada: aislar facturación en un módulo con adaptadores por país y proveedor externo.

---

## 6. Mejoras Propuestas a la Visión

1. Modelar distribuidor como Organización Comercial, no como tenant independiente.
2. Crear una unidad de venta directa del fabricante usando el mismo modelo que distribuidores.
3. Separar catálogo técnico de catálogo comercial.
4. Versionar fórmulas, precios, impuestos, descuentos y cotizaciones.
5. Diferenciar costo fabricante, precio base, precio distribuidor, precio vendedor y precio final.
6. Definir el proyecto como agregado raíz del ciclo comercial-operativo.
7. Implementar permisos por rol, atributos y alcance de datos.
8. Diseñar eventos de dominio para conectar módulos sin duplicar datos.
9. Separar cálculo de precios del flujo de aprobación comercial.
10. Preparar desde el inicio modelo multi-moneda, multi-idioma y multi-país.

---

## 7. Arquitectura General

### 7.1 Estilo Arquitectónico

Arquitectura recomendada:

- SaaS multi-tenant.
- Modular monolith inicial bien delimitado.
- Arquitectura limpia por módulos.
- DDD táctico donde el dominio lo justifique.
- Event-driven interno para cambios de estado.
- API-first para frontend web, móvil e integraciones.
- Evolución futura hacia servicios separados solo cuando haya presión real de escala u operación.

La recomendación inicial no es empezar con microservicios. El dominio es amplio y todavía requiere descubrimiento. Un monolito modular con límites fuertes reduce complejidad inicial y permite extraer servicios después.

### 7.2 Capas

#### Frontend

- Aplicación web administrativa.
- Portal de distribuidor.
- Portal operativo para producción e instalación.
- Futuras aplicaciones móviles.

#### Backend

- API HTTP.
- Autenticación y autorización.
- Casos de uso por módulo.
- Motor de cálculo.
- Motor documental.
- Procesamiento de eventos.
- Integraciones externas.

#### Dominio

- Entidades.
- Agregados.
- Value Objects.
- Reglas de negocio.
- Eventos de dominio.
- Políticas de autorización de dominio.

#### Infraestructura

- Base de datos relacional.
- Almacenamiento de documentos.
- Cola de eventos o jobs.
- Cache.
- Observabilidad.
- Integraciones con facturación, pagos y correo.

---

## 8. Bounded Contexts y Módulos

### 8.1 Plataforma

Responsabilidades:

- Tenants.
- Planes SaaS.
- Suscripciones.
- Configuración global.
- Administradores plataforma.
- Límites de uso.
- Auditoría global.

Entidades:

- PlatformAccount.
- Tenant.
- Subscription.
- Plan.
- FeatureFlag.
- UsageMetric.

### 8.2 Identidad y Acceso

Responsabilidades:

- Usuarios.
- Roles.
- Permisos.
- Sesiones.
- Invitaciones.
- Alcances de acceso.

Entidades:

- User.
- Role.
- Permission.
- UserRoleAssignment.
- AccessScope.
- Invitation.

### 8.3 Organización Comercial

Responsabilidades:

- Fabricante.
- Distribuidores.
- Sucursales.
- Equipos comerciales.
- Identidad corporativa.
- Relación fabricante-distribuidor.

Entidades:

- ManufacturerProfile.
- CommercialOrganization.
- DistributorProfile.
- Branch.
- SalesTeam.
- BrandIdentity.
- CommercialAgreement.

### 8.4 Catálogo Técnico

Responsabilidades:

- Productos.
- Líneas.
- Colecciones.
- Materiales.
- Accesorios.
- Motores.
- Restricciones técnicas.
- Disponibilidad por canal.

Entidades:

- Product.
- ProductLine.
- Collection.
- Material.
- Accessory.
- Motor.
- Component.
- TechnicalRule.
- ProductAvailability.

### 8.5 Precios y Condiciones Comerciales

Responsabilidades:

- Costos del fabricante.
- Listas de precios.
- Márgenes.
- Descuentos.
- Impuestos.
- Monedas.
- Condiciones por distribuidor.

Entidades:

- CostList.
- PriceList.
- PriceListVersion.
- PriceRule.
- MarginPolicy.
- DiscountPolicy.
- TaxPolicy.
- Currency.
- ExchangeRate.
- CommercialCondition.

### 8.6 Motor de Cálculo

Responsabilidades:

- Fórmulas configurables.
- Variables.
- Versiones.
- Simulación de cálculo.
- Auditoría de resultados.
- Validaciones técnicas.

Entidades:

- CalculationFormula.
- FormulaVersion.
- CalculationVariable.
- CalculationContext.
- CalculationResult.
- CalculationTrace.
- RuleSet.

### 8.7 CRM y Clientes

Responsabilidades:

- Prospectos.
- Clientes finales.
- Contactos.
- Direcciones.
- Historial comercial.

Entidades:

- Lead.
- Customer.
- Contact.
- Address.
- CustomerNote.
- CustomerSegment.

### 8.8 Proyectos

Responsabilidades:

- Ciclo completo del cliente.
- Estado global.
- Historial.
- Relación con cotización, producción, instalación, pagos y documentos.

Entidades:

- Project.
- ProjectStage.
- ProjectParticipant.
- ProjectTimelineEvent.
- ProjectDocument.
- ProjectNote.

### 8.9 Medición y Visita Técnica

Responsabilidades:

- Agenda de visitas.
- Toma de medidas.
- Ambientes.
- Validación técnica.
- Evidencias.

Entidades:

- SiteVisit.
- MeasurementSet.
- Room.
- Opening.
- Measurement.
- TechnicalEvidence.

### 8.10 Cotización

Responsabilidades:

- Versiones de cotización.
- Ítems cotizados.
- Configuración de producto.
- Aprobaciones.
- Documentos comerciales.

Entidades:

- Quote.
- QuoteVersion.
- QuoteItem.
- ProductConfiguration.
- QuoteAdjustment.
- QuoteApproval.
- QuoteSnapshot.

### 8.11 Producción

Responsabilidades:

- Órdenes de producción.
- Despiece.
- Asignación de recursos.
- Estados de fabricación.
- Control de calidad.

Entidades:

- ProductionOrder.
- ProductionItem.
- BillOfMaterials.
- WorkOrder.
- ProductionTask.
- QualityCheck.
- ProductionIncident.

### 8.12 Inventario

Responsabilidades:

- Existencias.
- Reservas.
- Movimientos.
- Bodegas.
- Lotes.
- Kardex.

Entidades:

- Warehouse.
- StockItem.
- StockMovement.
- InventoryReservation.
- Lot.
- InventoryAdjustment.

### 8.13 Despacho e Instalación

Responsabilidades:

- Programación de despacho.
- Equipos de instalación.
- Rutas.
- Evidencias.
- Actas de entrega.

Entidades:

- DispatchOrder.
- DeliveryPackage.
- InstallationOrder.
- InstallationTask.
- InstallerAssignment.
- InstallationEvidence.
- CompletionCertificate.

### 8.14 Finanzas y Facturación

Responsabilidades:

- Anticipos.
- Pagos.
- Facturas.
- Saldos.
- Cartera.
- Notas crédito.
- Facturación electrónica.

Entidades:

- Invoice.
- InvoiceLine.
- Payment.
- PaymentPlan.
- Deposit.
- AccountReceivable.
- CreditNote.
- ElectronicInvoiceSubmission.

### 8.15 Garantías y Postventa

Responsabilidades:

- Garantías.
- Reclamos.
- Servicios postventa.
- Reinstalaciones.
- Repuestos.

Entidades:

- Warranty.
- WarrantyPolicy.
- Claim.
- ServiceOrder.
- ReplacementPart.
- PostSaleEvidence.

### 8.16 Documentos y Plantillas

Responsabilidades:

- Plantillas por fabricante y distribuidor.
- PDFs.
- Cotizaciones.
- Facturas.
- Garantías.
- Actas.
- Marca blanca.

Entidades:

- DocumentTemplate.
- GeneratedDocument.
- TemplateVariable.
- DocumentBranding.
- DocumentSignature.

### 8.17 Notificaciones

Responsabilidades:

- Correos.
- WhatsApp o SMS futuro.
- Alertas internas.
- Recordatorios.

Entidades:

- Notification.
- NotificationTemplate.
- NotificationPreference.
- DeliveryLog.

### 8.18 Reportes e Indicadores

Responsabilidades:

- Dashboard gerencial.
- Ventas.
- Producción.
- Instalación.
- Rentabilidad.
- Cartera.
- Actividad por distribuidor.

Entidades:

- ReportDefinition.
- Dashboard.
- MetricSnapshot.
- KPI.

---

## 9. Entidades Principales y Relaciones

### 9.1 Jerarquía Multi-Tenant

```text
Platform
  -> Tenant (Fabricante)
      -> CommercialOrganization (Venta directa, distribuidor, sucursal)
          -> Branch
          -> User assignments
          -> Customers
          -> Projects
```

Reglas:

- Todo dato operativo pertenece a un `tenant_id`.
- Todo dato comercial sensible pertenece a una `commercial_organization_id`.
- Los catálogos técnicos pertenecen al fabricante tenant.
- Los clientes finales pertenecen a una organización comercial, con posibilidad de visibilidad operativa para el fabricante.

### 9.2 Proyecto

```text
Project
  -> Customer
  -> SiteVisits
  -> MeasurementSets
  -> Quotes
  -> ProductionOrders
  -> DispatchOrders
  -> InstallationOrders
  -> Invoices
  -> Payments
  -> Warranties
  -> Documents
  -> TimelineEvents
```

El proyecto es el punto de unión. Los módulos no deben crear copias independientes del cliente, producto o estado general.

### 9.3 Producto y Configuración

```text
Product
  -> ProductLine
  -> Collection
  -> Materials
  -> Accessories
  -> Motors
  -> TechnicalRules
  -> CalculationFormula
```

```text
QuoteItem
  -> Product
  -> ProductConfiguration
  -> FormulaVersion
  -> PriceListVersion
  -> CalculationResult
```

La cotización debe guardar referencias y snapshots. La referencia permite trazabilidad. El snapshot preserva el resultado histórico.

### 9.4 Precios

```text
Manufacturer CostList
  -> Base product/component costs

Manufacturer PriceList
  -> Suggested or wholesale prices

Distributor PriceList
  -> Derived commercial prices
  -> Margins
  -> Discounts
  -> Overrides allowed by policy
```

El costo del fabricante nunca se modifica desde el distribuidor.

---

## 10. Modelo de Permisos

### 10.1 Enfoque

El sistema debe usar un modelo híbrido:

- RBAC: qué puede hacer un rol.
- ABAC: bajo qué condiciones puede hacerlo.
- Data Scope: sobre qué datos puede operar.

### 10.2 Dimensiones de Acceso

Cada permiso debe evaluarse con:

- Tenant.
- Organización comercial.
- Sucursal.
- Rol.
- Propiedad del registro.
- Estado del proyecto.
- Tipo de dato.
- Visibilidad de costos.
- Nivel de aprobación.

### 10.3 Roles Base

#### Administrador Plataforma

Acceso a configuración global, tenants, planes, métricas SaaS y soporte. No debe operar datos internos de un tenant salvo por modo soporte auditado.

#### Administrador Fabricante

Administra tenant, catálogo, usuarios, distribuidores, precios, producción, inventario, facturación y reportes.

#### Administrador Distribuidor

Administra usuarios, clientes, vendedores, marca, listas comerciales propias y proyectos de su organización.

#### Gerente Comercial

Ve pipeline, cotizaciones, desempeño, descuentos, aprobaciones y reportes comerciales dentro de su scope.

#### Vendedor

Gestiona prospectos, clientes, visitas, cotizaciones y negociación. No ve costos internos salvo permiso explícito.

#### Medidor

Gestiona visitas técnicas, medidas, fotos y validaciones. No ve márgenes ni datos financieros sensibles.

#### Supervisor

Coordina producción o instalación según asignación. Ve estados, tareas e incidencias.

#### Fabricante Operativo

Ve órdenes de producción, materiales, inventario, calidad y despacho. No necesariamente ve negociación comercial del distribuidor.

#### Instalador

Ve órdenes de instalación asignadas, dirección, productos a instalar, evidencias y actas. No ve costos ni márgenes.

#### Auxiliar Administrativo

Gestiona documentos, facturación, pagos, agenda y soporte administrativo según permisos.

### 10.4 Permisos Sensibles

Permisos que deben ser explícitos:

- Ver costo fabricante.
- Modificar costo fabricante.
- Ver margen distribuidor.
- Aprobar descuento.
- Cambiar fórmula.
- Publicar lista de precios.
- Aprobar cotización.
- Crear orden de producción.
- Anular factura.
- Ver clientes de otros distribuidores.
- Acceso soporte plataforma.

---

## 11. Flujo de Información

### 11.1 Flujo Principal

```text
Prospecto
  -> Cliente
  -> Proyecto
  -> Visita técnica
  -> Medidas
  -> Cotización
  -> Negociación
  -> Aprobación
  -> Anticipo
  -> Orden de producción
  -> Fabricación
  -> Control de calidad
  -> Despacho
  -> Instalación
  -> Garantía
  -> Proyecto cerrado
```

### 11.2 Eventos de Dominio Recomendados

- LeadConvertedToCustomer.
- ProjectCreated.
- SiteVisitScheduled.
- MeasurementsApproved.
- QuoteCalculated.
- QuoteSent.
- QuoteApproved.
- DepositReceived.
- ProductionOrderCreated.
- ProductionCompleted.
- QualityCheckApproved.
- DispatchScheduled.
- InstallationCompleted.
- InvoiceIssued.
- PaymentReceived.
- WarrantyActivated.
- ProjectClosed.

Los eventos permiten comunicar módulos sin duplicar información ni acoplar pantallas directamente.

---

## 12. Cómo Evitar Duplicación de Datos

### 12.1 Referencias Canónicas

Debe existir una fuente canónica para cada tipo de información:

- Producto: catálogo técnico del fabricante.
- Costo: lista de costos del fabricante.
- Precio comercial: lista de precios vigente.
- Cliente: CRM de la organización comercial propietaria.
- Proyecto: módulo de proyectos.
- Medidas: módulo de medición.
- Producción: módulo de producción.
- Facturación: módulo financiero.

### 12.2 Snapshots Controlados

No toda repetición es duplicación incorrecta. Algunos datos deben congelarse para trazabilidad:

- Cotización aprobada.
- Precio calculado.
- Fórmula usada.
- Impuestos aplicados.
- Datos fiscales del emisor y receptor.
- Documento PDF emitido.
- Garantía generada.

Regla: usar referencias para datos vivos y snapshots para documentos, aprobaciones y resultados históricos.

### 12.3 Prohibiciones de Diseño

- No copiar catálogos completos por distribuidor.
- No crear clientes duplicados por cada cotización.
- No crear una orden de producción desconectada del proyecto.
- No recalcular cotizaciones históricas usando precios actuales.
- No guardar costos del fabricante en entidades editables por distribuidor.

---

## 13. Soporte para Múltiples Fabricantes

### 13.1 Tenant por Fabricante

Cada fabricante es un tenant independiente.

Cada tenant tiene:

- Usuarios.
- Roles.
- Organizaciones comerciales.
- Catálogos.
- Productos.
- Fórmulas.
- Precios.
- Clientes.
- Proyectos.
- Producción.
- Inventario.
- Facturación.

### 13.2 Aislamiento de Datos

Todas las consultas operativas deben filtrar por tenant. La arquitectura debe impedir acceso cruzado por defecto.

Medidas recomendadas:

- `tenant_id` obligatorio en entidades operativas.
- Middleware de tenant context.
- Políticas centralizadas de autorización.
- Pruebas automatizadas de aislamiento.
- Auditoría de accesos.
- Opcional futuro: particionamiento o bases separadas para tenants enterprise.

### 13.3 Configuración por Tenant

Cada fabricante puede configurar:

- Moneda base.
- Idioma principal.
- País fiscal.
- Impuestos.
- Catálogo.
- Fórmulas.
- Plantillas de documento.
- Roles personalizados.
- Flujos de aprobación.
- Integraciones.

---

## 14. Listas de Precios

### 14.1 Tipos de Precio

El sistema debe diferenciar:

- Costo fabricante.
- Precio base fabricante.
- Precio mayorista.
- Precio sugerido.
- Precio distribuidor.
- Precio vendedor.
- Precio final cliente.

### 14.2 Modelo de Listas

Una lista de precios debe tener:

- Tenant.
- Organización propietaria.
- Moneda.
- Vigencia.
- Versión.
- Estado.
- Reglas aplicables.
- Segmento comercial.
- Canal.

Estados sugeridos:

- Borrador.
- En revisión.
- Publicada.
- Archivada.

### 14.3 Derivación de Precios

El precio final puede calcularse así:

```text
Costo fabricante
  + regla de margen fabricante
  = precio base o mayorista
  + margen distribuidor
  + accesorios
  + motor
  + instalación
  + impuestos
  - descuentos autorizados
  = precio final cliente
```

### 14.4 Reglas por Distribuidor

Un distribuidor puede tener:

- Margen general.
- Margen por línea.
- Margen por producto.
- Margen por colección.
- Descuento máximo permitido.
- Lista de precios propia.
- Redondeos.
- Recargos por zona.
- Costos de instalación propios.

Todo debe aplicarse sin modificar el costo base del fabricante.

---

## 15. Motor de Cálculo Configurable

### 15.1 Objetivo

Permitir que el fabricante configure reglas de cálculo para productos sin cambiar código cada vez que cambie una fórmula comercial o técnica.

### 15.2 Componentes

- Fórmulas versionadas.
- Variables de entrada.
- Variables derivadas.
- Tablas de referencia.
- Reglas condicionales.
- Validaciones.
- Redondeos.
- Trazabilidad del cálculo.
- Simulador antes de publicar.

### 15.3 Entradas del Cálculo

Ejemplos:

- Ancho.
- Alto.
- Área.
- Tipo de producto.
- Material.
- Colección.
- Color.
- Accesorios.
- Motor.
- Tipo de instalación.
- Ciudad.
- Moneda.
- Canal comercial.
- Lista de precios.
- Distribuidor.

### 15.4 Salidas del Cálculo

Ejemplos:

- Cantidad de material.
- Desperdicio.
- Componentes requeridos.
- Costo estimado.
- Precio base.
- Precio final.
- Impuestos.
- Restricciones incumplidas.
- Tiempo estimado de producción.

### 15.5 Versionamiento

Cada cálculo debe guardar:

- FormulaVersion usada.
- PriceListVersion usada.
- Variables de entrada.
- Resultado.
- Trace del cálculo.
- Usuario que calculó.
- Fecha.

Esto permite auditoría, soporte y reproducción de cotizaciones históricas.

### 15.6 Seguridad del Motor

No se recomienda ejecutar código arbitrario escrito por usuarios.

Opciones recomendadas:

- Lenguaje declarativo de expresiones limitado.
- Árbol de reglas configurable.
- DSL controlado.
- Tablas de decisión.
- Motor de reglas con funciones permitidas.

El motor debe impedir acceso a sistema operativo, red, archivos o información fuera del contexto autorizado.

---

## 16. Estados del Proyecto

Estados sugeridos:

1. Prospecto.
2. Cliente creado.
3. Visita técnica pendiente.
4. Medición realizada.
5. Cotización en preparación.
6. Cotización enviada.
7. En negociación.
8. Aprobado por cliente.
9. Anticipo pendiente.
10. Anticipo recibido.
11. En producción.
12. Control de calidad.
13. Listo para despacho.
14. Despachado.
15. Instalación programada.
16. Instalado.
17. Garantía activa.
18. Cerrado.
19. Perdido.
20. Cancelado.

Los estados deben modelarse como workflow configurable por tenant, con transiciones permitidas por rol.

---

## 17. Auditoría y Trazabilidad

Toda acción crítica debe auditar:

- Tenant.
- Organización.
- Usuario.
- Rol activo.
- Acción.
- Entidad.
- Valor anterior.
- Valor nuevo.
- Fecha.
- IP o dispositivo.
- Motivo cuando aplique.

Acciones críticas:

- Cambios de precios.
- Cambios de costos.
- Publicación de fórmulas.
- Aprobación de descuentos.
- Aprobación de cotizaciones.
- Generación de factura.
- Anulación de documentos.
- Cambio de estado de producción.
- Cierre de proyecto.

---

## 18. Integraciones Futuras

La arquitectura debe preparar adaptadores para:

- Facturación electrónica.
- Pasarelas de pago.
- Contabilidad.
- CRM externo.
- WhatsApp.
- SMS.
- Correo transaccional.
- Mapas y rutas.
- BI externo.
- API pública para distribuidores grandes.

Las integraciones deben vivir detrás de puertos/adaptadores para evitar dependencia directa del dominio.

---

## 19. Recomendaciones de Persistencia

Base principal recomendada:

- Relacional transaccional para ERP, permisos, proyectos, cotizaciones, producción, inventario y finanzas.

Complementos:

- Object storage para documentos, imágenes y evidencias.
- Cache para catálogos, permisos y listas publicadas.
- Cola de jobs para documentos, notificaciones e integraciones.
- Bus de eventos interno para eventos de dominio.
- Motor analítico o réplicas para reportes cuando el volumen lo requiera.

---

## 20. Principios de Diseño

1. El proyecto es el agregado central del negocio.
2. El fabricante es tenant.
3. El distribuidor es organización comercial dentro del tenant.
4. Los productos no se copian por distribuidor.
5. El costo fabricante nunca se modifica desde el distribuidor.
6. Los precios son configuraciones versionadas.
7. Las fórmulas son versionadas, auditables y simulables.
8. Los permisos dependen de rol, alcance y atributos.
9. Los documentos emitidos deben guardar snapshot.
10. Los módulos colaboran mediante referencias y eventos.
11. La arquitectura debe permitir operación directa y por distribuidores con el mismo modelo.
12. La plataforma debe diseñarse desde el inicio para multi-moneda, multi-idioma y multi-país.

---

## 21. Roadmap Técnico Sugerido

### Fase 1: Fundaciones

- Multi-tenant.
- Identidad y permisos.
- Organizaciones comerciales.
- Catálogo técnico.
- CRM básico.
- Proyecto.

### Fase 2: Cotización Profesional

- Medidas.
- Configuración de producto.
- Motor de cálculo.
- Listas de precios.
- Cotizaciones versionadas.
- Documentos PDF.

### Fase 3: Operación

- Orden de producción.
- Inventario básico.
- Control de calidad.
- Despacho.
- Instalación.

### Fase 4: Finanzas

- Anticipos.
- Pagos.
- Facturas.
- Cartera.
- Facturación electrónica.

### Fase 5: Escala e Integraciones

- API pública.
- Aplicación móvil.
- Analítica avanzada.
- Integraciones contables.
- Automatizaciones.

---

## 22. Decisiones Arquitectónicas Iniciales

| Decisión | Recomendación |
| --- | --- |
| Unidad tenant | Fabricante |
| Unidad comercial | Organización comercial |
| Centro del dominio | Proyecto |
| Catálogo | Propiedad del fabricante |
| Precios distribuidor | Derivados y versionados |
| Cálculos | Motor configurable y auditado |
| Permisos | RBAC + ABAC + scopes |
| Arquitectura inicial | Monolito modular |
| Evolución futura | Servicios extraíbles por módulo |
| Integraciones | Puertos y adaptadores |
| Documentos | Snapshots inmutables |

---

## 23. Conclusión

La plataforma debe construirse como un ERP SaaS multi-tenant donde cada fabricante opera como tenant y cada distribuidor funciona como organización comercial con identidad, usuarios, clientes y reglas propias.

La clave arquitectónica es mantener el proyecto como núcleo del sistema y evitar que cotización, producción, instalación, facturación y garantía se conviertan en silos separados. El modelo debe preservar una fuente única de verdad, usar snapshots solo cuando exista una razón legal, comercial o histórica, y permitir que cada usuario vea la misma información desde una perspectiva distinta según permisos y alcance.

El mayor riesgo no es técnico sino de modelado: si se duplican productos, clientes, precios o proyectos por canal comercial, el sistema perderá trazabilidad y será difícil de escalar. La arquitectura propuesta evita ese problema mediante tenant por fabricante, organizaciones comerciales para distribuidores, listas de precios derivadas, fórmulas versionadas y permisos contextuales.
