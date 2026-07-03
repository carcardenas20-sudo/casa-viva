# 04 - Diseno Conceptual de Base de Datos

## 1. Proposito del documento

Este documento define el diseno conceptual de datos para la plataforma SaaS ERP orientada a fabricantes, distribuidores y comercializadores de productos fabricados a medida.

No incluye SQL, migraciones ni definiciones fisicas. Su objetivo es establecer:

- Entidades principales.
- Relaciones.
- Cardinalidades.
- Catalogos.
- Tablas maestras.
- Indices importantes.
- Decisiones de modelado.

El modelo debe soportar persianas y cortinas como primer vertical, pero debe ser suficientemente flexible para otros productos fabricados a medida.

---

## 2. Principios de modelado

### 2.1 El fabricante es el tenant

Cada fabricante opera como tenant. Sus catalogos, formulas, costos, distribuidores, proyectos, produccion e inventario se aislan del resto de fabricantes.

Decision:

- Toda entidad operativa debe tener `tenant_id`.
- Toda entidad comercial sensible debe tener tambien `commercial_organization_id` cuando aplique.

Razon:

- El fabricante controla productos, costos, formulas y produccion.
- El distribuidor trabaja dentro del ecosistema comercial del fabricante, pero con identidad propia.

### 2.2 El proyecto es el centro operativo

El proyecto agrupa cliente, medidas, cotizaciones, produccion, instalacion, documentos, pagos y garantias.

Razon:

- El negocio real no termina en la cotizacion.
- Una misma venta atraviesa multiples areas.
- Evita duplicar informacion entre modulos.

### 2.3 Separar datos canonicos y snapshots

Datos canonicos:

- Cliente.
- Producto.
- Material.
- Formula vigente.
- Lista de precios vigente.
- Proyecto.
- Medidas aprobadas.

Snapshots:

- Cotizacion enviada.
- Cotizacion aprobada.
- Documento emitido.
- Factura emitida.
- Resultado de calculo.
- Datos fiscales usados.

Razon:

- Los datos vivos pueden cambiar.
- Los documentos y aprobaciones deben preservar historia.

### 2.4 Versionar lo que afecta precio, produccion o historia

Deben versionarse:

- Listas de precios.
- Costos.
- Formulas.
- Cotizaciones.
- Plantillas de documentos.
- Politicas comerciales.
- Politicas de garantia.

Razon:

- Una cotizacion historica debe poder explicarse aunque hoy cambien precios, materiales o formulas.

---

## 3. Convenciones conceptuales

### 3.1 Identificadores

Todas las entidades principales deben tener un identificador unico.

Campos conceptuales comunes:

- `id`.
- `tenant_id`.
- `created_at`.
- `updated_at`.
- `created_by`.
- `updated_by`.
- `status`.

### 3.2 Alcance de datos

Tipos de alcance:

- Plataforma: configuracion global SaaS.
- Tenant: datos del fabricante.
- Organizacion comercial: venta directa, distribuidor, sucursal o aliado.
- Usuario: asignaciones, tareas, propiedad de registros.

### 3.3 Borrado

Para entidades de negocio se recomienda borrado logico, no borrado fisico.

Razon:

- ERP requiere auditoria.
- Documentos historicos no deben perder referencias.
- Facturacion y garantia necesitan trazabilidad.

---

## 4. Vista general de entidades

```text
Platform
  -> Tenant
      -> CommercialOrganization
          -> Users
          -> Customers
          -> Projects
              -> SiteVisits
              -> MeasurementSets
              -> Quotes
              -> ProductionOrders
              -> DispatchOrders
              -> InstallationOrders
              -> Invoices
              -> Payments
              -> Warranties

Tenant
  -> Catalog
      -> Products
      -> Materials
      -> Accessories
      -> Motors
      -> TechnicalRules
      -> Formulas

Tenant
  -> Pricing
      -> CostLists
      -> PriceLists
      -> MarginPolicies
      -> DiscountPolicies
      -> TaxPolicies
```

---

## 5. Plataforma y tenancy

### 5.1 Entidades

#### PlatformAccount

Representa la cuenta global dentro de la plataforma SaaS.

Relaciones:

- PlatformAccount 1:N Tenant.

Razon:

- Permite administrar multiples fabricantes desde una capa SaaS.

#### Tenant

Representa un fabricante.

Relaciones:

- Tenant 1:N CommercialOrganization.
- Tenant 1:N UserMembership.
- Tenant 1:N Product.
- Tenant 1:N Project.
- Tenant 1:N PriceList.
- Tenant 1:N Formula.

Cardinalidad:

- Un tenant puede tener muchos distribuidores, usuarios, productos y proyectos.
- Un proyecto pertenece a un solo tenant.

#### TenantSettings

Configuracion general del fabricante.

Relaciones:

- Tenant 1:1 TenantSettings.

Incluye:

- Moneda base.
- Pais fiscal.
- Idioma principal.
- Zona horaria.
- Politicas comerciales.
- Configuracion documental.

#### Subscription

Suscripcion SaaS del tenant.

Relaciones:

- Tenant 1:N Subscription.
- Plan 1:N Subscription.

Razon:

- Permite historial de planes y cambios comerciales.

#### Plan

Plan comercial de la plataforma.

Relaciones:

- Plan 1:N Subscription.
- Plan N:M Feature.

#### Feature

Caracteristica habilitable por plan o tenant.

Relaciones:

- Feature N:M Plan.
- Feature N:M Tenant mediante TenantFeatureOverride.

### 5.2 Indices importantes

- Tenant por estado.
- Tenant por identificador fiscal.
- Subscription por tenant y estado.
- Feature por codigo.

Razon:

- La plataforma necesitara consultar tenants activos, limites de plan y capacidades habilitadas.

---

## 6. Organizaciones comerciales

### 6.1 Entidades

#### CommercialOrganization

Representa venta directa del fabricante, distribuidor, sucursal o aliado.

Relaciones:

- Tenant 1:N CommercialOrganization.
- CommercialOrganization 1:N Branch.
- CommercialOrganization 1:N Customer.
- CommercialOrganization 1:N Project.
- CommercialOrganization 1:N UserMembership.
- CommercialOrganization 1:N PriceList.

Tipos:

- ManufacturerDirect.
- Distributor.
- Branch.
- Partner.

Razon:

- Evita tratar cada distribuidor como tenant independiente.
- Permite identidad, usuarios, clientes y precios propios.

#### ManufacturerProfile

Perfil propio del fabricante.

Relaciones:

- Tenant 1:1 ManufacturerProfile.

Incluye:

- Razon social.
- Identificacion fiscal.
- Datos de contacto.
- Datos fiscales.
- Marca principal.

#### DistributorProfile

Informacion especializada de un distribuidor.

Relaciones:

- CommercialOrganization 1:0..1 DistributorProfile.

Incluye:

- Nivel de distribuidor.
- Codigo interno.
- Condiciones comerciales.
- Territorios autorizados.
- Estado de relacion.

#### Branch

Sucursal, showroom o punto operativo.

Relaciones:

- CommercialOrganization 1:N Branch.
- Branch 1:N UserMembership.
- Branch 1:N Warehouse, si aplica.

#### BrandIdentity

Identidad visual y documental.

Relaciones:

- CommercialOrganization 1:1 BrandIdentity.

Incluye:

- Logo.
- Colores.
- Nombre comercial.
- Datos de contacto visibles.
- Plantillas asociadas.

#### CommercialAgreement

Acuerdo entre fabricante y distribuidor.

Relaciones:

- Tenant 1:N CommercialAgreement.
- CommercialOrganization 1:N CommercialAgreement.

Incluye:

- Vigencia.
- Lineas autorizadas.
- Descuentos base.
- Condiciones de pago.
- Territorio.
- Responsabilidad de instalacion.

### 6.2 Cardinalidades clave

- Un tenant tiene muchas organizaciones comerciales.
- Una organizacion comercial pertenece a un tenant.
- Una organizacion comercial puede tener muchas sucursales.
- Un distribuidor puede tener muchos acuerdos comerciales historicos.
- Un acuerdo comercial pertenece a un distribuidor y a un tenant.

### 6.3 Indices importantes

- CommercialOrganization por tenant y tipo.
- CommercialOrganization por tenant y estado.
- DistributorProfile por nivel.
- CommercialAgreement por tenant, organizacion y vigencia.
- Branch por organizacion y ciudad.

Razon:

- Se consultaran frecuentemente distribuidores activos, permisos comerciales y condiciones vigentes.

---

## 7. Identidad, usuarios y permisos

### 7.1 Entidades

#### User

Persona autenticable.

Relaciones:

- User 1:N UserMembership.
- User 1:N UserRoleAssignment.
- User 1:N AuditLog.

Razon:

- Un usuario podria participar en mas de un tenant o mas de una organizacion si la plataforma lo permite.

#### UserMembership

Relacion de usuario con tenant, organizacion y sucursal.

Relaciones:

- User N:1 UserMembership.
- Tenant 1:N UserMembership.
- CommercialOrganization 0..1:N UserMembership.
- Branch 0..1:N UserMembership.

Incluye:

- Estado.
- Fecha de invitacion.
- Fecha de activacion.
- Organizacion activa por defecto.

#### Role

Rol configurable.

Relaciones:

- Tenant 1:N Role.
- Role N:M Permission.
- UserMembership N:M Role.

Tipos base:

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

#### Permission

Permiso atomico.

Relaciones:

- Permission N:M Role.

Ejemplos:

- `project.read`.
- `quote.approve`.
- `cost.view`.
- `price.publish`.
- `formula.publish`.
- `invoice.cancel`.

#### AccessScope

Define alcance de acceso.

Relaciones:

- UserRoleAssignment N:1 AccessScope.

Tipos:

- Tenant completo.
- Organizacion comercial.
- Sucursal.
- Equipo.
- Propietario.

#### UserRoleAssignment

Asigna un rol a un usuario en un alcance.

Relaciones:

- UserMembership 1:N UserRoleAssignment.
- Role 1:N UserRoleAssignment.
- AccessScope 1:N UserRoleAssignment.

#### Invitation

Invitacion de usuario.

Relaciones:

- Tenant 1:N Invitation.
- CommercialOrganization 0..1:N Invitation.
- Role 0..N Invitation mediante roles sugeridos.

### 7.2 Cardinalidades clave

- Un usuario puede tener membresias en varios tenants.
- Un usuario puede tener varios roles dentro de una membresia.
- Un rol puede tener muchos permisos.
- Un permiso puede pertenecer a muchos roles.
- Un rol se define por tenant, salvo roles globales de plataforma.

### 7.3 Indices importantes

- User por email unico.
- UserMembership por user y tenant.
- UserMembership por tenant, organizacion y estado.
- Role por tenant y codigo.
- Permission por codigo.
- UserRoleAssignment por membership, role y scope.

Razon:

- La autorizacion se evaluara en casi todas las solicitudes.
- Los permisos deben resolverse con baja latencia.

---

## 8. CRM y clientes

### 8.1 Entidades

#### Lead

Prospecto comercial.

Relaciones:

- Tenant 1:N Lead.
- CommercialOrganization 1:N Lead.
- User 0..1:N Lead como responsable.
- Lead 0..1:1 Customer al convertirse.

#### Customer

Cliente final o cuenta corporativa.

Relaciones:

- Tenant 1:N Customer.
- CommercialOrganization 1:N Customer.
- Customer 1:N Contact.
- Customer 1:N Address.
- Customer 1:N Project.

Razon:

- El cliente pertenece comercialmente a una organizacion.
- El fabricante podria tener visibilidad operativa segun permisos.

#### Contact

Persona de contacto del cliente.

Relaciones:

- Customer 1:N Contact.

#### Address

Direccion fiscal, instalacion, despacho o correspondencia.

Relaciones:

- Customer 1:N Address.
- Project 0..1:N AddressSnapshot o direccion seleccionada.

#### CustomerSegment

Clasificacion comercial.

Relaciones:

- Customer N:M CustomerSegment.

Ejemplos:

- Residencial.
- Corporativo.
- Arquitecto.
- Constructor.
- Hotel.
- Alto potencial.

#### CustomerNote

Nota comercial o administrativa.

Relaciones:

- Customer 1:N CustomerNote.
- User 1:N CustomerNote.

### 8.2 Cardinalidades clave

- Una organizacion comercial tiene muchos clientes.
- Un cliente puede tener muchos contactos y direcciones.
- Un lead puede convertirse en un cliente.
- Un cliente puede tener muchos proyectos.

### 8.3 Indices importantes

- Lead por tenant, organizacion, estado y responsable.
- Lead por origen y fecha.
- Customer por tenant y organizacion.
- Customer por documento fiscal.
- Customer por nombre busqueda.
- Contact por email y telefono.

Razon:

- CRM requiere busqueda rapida, filtros por vendedor y seguimiento de pipeline.

---

## 9. Catalogo tecnico

### 9.1 Entidades maestras

#### ProductLine

Linea de producto.

Ejemplos:

- Persiana enrollable.
- Panel japones.
- Sheer elegance.
- Romana.
- Toldos.
- Motorizacion.

Relaciones:

- Tenant 1:N ProductLine.
- ProductLine 1:N Product.

#### Collection

Coleccion comercial o tecnica.

Relaciones:

- Tenant 1:N Collection.
- ProductLine 1:N Collection.
- Collection N:M Material.

#### Product

Producto vendible o configurable.

Relaciones:

- Tenant 1:N Product.
- ProductLine 1:N Product.
- Product N:M Material mediante ProductMaterial.
- Product N:M Accessory mediante ProductAccessory.
- Product N:M Motor mediante ProductMotor.
- Product 1:N TechnicalRule.
- Product 1:N ProductAvailability.
- Product 1:N FormulaAssignment.

#### Material

Tela, lona, screen, blackout, perfil u otro insumo principal.

Relaciones:

- Tenant 1:N Material.
- Material N:M Collection.
- Material 1:N InventoryItem.

#### Color

Color o acabado.

Relaciones:

- Material 1:N Color.

#### Accessory

Accesorio vendible o requerido.

Ejemplos:

- Cadena.
- Soporte.
- Cenefa.
- Control remoto.
- Canaleta.

Relaciones:

- Tenant 1:N Accessory.
- Product N:M Accessory.

#### Motor

Motor o sistema electrico.

Relaciones:

- Tenant 1:N Motor.
- Product N:M Motor.
- Motor 1:N WarrantyPolicy.

#### Component

Componente tecnico usado en produccion.

Relaciones:

- Tenant 1:N Component.
- Product N:M Component.
- Component 1:N InventoryItem.

#### TechnicalRule

Regla de compatibilidad o restriccion.

Relaciones:

- Product 1:N TechnicalRule.
- Material 0..1:N TechnicalRule.
- Motor 0..1:N TechnicalRule.

Ejemplos:

- Ancho maximo.
- Alto maximo.
- Area maxima.
- Motor requerido.
- Material no apto exterior.

#### ProductAvailability

Disponibilidad comercial por organizacion, canal, pais o distribuidor.

Relaciones:

- Product 1:N ProductAvailability.
- CommercialOrganization 0..1:N ProductAvailability.
- CommercialAgreement 0..1:N ProductAvailability.

### 9.2 Cardinalidades clave

- Un tenant tiene muchas lineas, productos, materiales y accesorios.
- Un producto pertenece a una linea.
- Un producto puede usar muchos materiales.
- Un material puede estar disponible para muchos productos.
- Un producto puede tener muchas reglas tecnicas.
- Un producto puede estar autorizado para muchas organizaciones comerciales.

### 9.3 Indices importantes

- Product por tenant, linea y estado.
- Product por codigo interno.
- ProductLine por tenant y codigo.
- Material por tenant, coleccion y estado.
- Color por material y codigo.
- ProductAvailability por tenant, producto y organizacion.
- TechnicalRule por producto y tipo.

Razon:

- Cotizacion y configuracion consultan catalogo constantemente.
- La disponibilidad por canal evita vender productos no autorizados.

---

## 10. Motor de calculo y formulas

### 10.1 Entidades

#### Formula

Definicion logica de una formula de calculo.

Relaciones:

- Tenant 1:N Formula.
- Formula 1:N FormulaVersion.

#### FormulaVersion

Version publicada o borrador de una formula.

Relaciones:

- Formula 1:N FormulaVersion.
- Product 0..N FormulaAssignment.
- QuoteItem 0..1:N FormulaVersion como referencia historica.

Estados:

- Draft.
- Published.
- Archived.

#### CalculationVariable

Variable disponible para formulas.

Relaciones:

- Tenant 1:N CalculationVariable.
- FormulaVersion N:M CalculationVariable.

Ejemplos:

- width.
- height.
- area.
- material_cost.
- motor_cost.
- waste_factor.

#### FormulaAssignment

Asignacion de formula a producto, linea, material o contexto comercial.

Relaciones:

- FormulaVersion 1:N FormulaAssignment.
- Product 0..1:N FormulaAssignment.
- ProductLine 0..1:N FormulaAssignment.
- CommercialOrganization 0..1:N FormulaAssignment.

#### CalculationRun

Ejecucion de un calculo.

Relaciones:

- Tenant 1:N CalculationRun.
- Project 0..1:N CalculationRun.
- QuoteItem 0..1:N CalculationRun.
- FormulaVersion 1:N CalculationRun.

#### CalculationResult

Resultado detallado del calculo.

Relaciones:

- CalculationRun 1:1 CalculationResult.

Incluye:

- Variables de entrada.
- Variables derivadas.
- Resultado tecnico.
- Resultado comercial.
- Errores o advertencias.

#### CalculationTrace

Trazabilidad paso a paso.

Relaciones:

- CalculationRun 1:N CalculationTrace.

### 10.2 Cardinalidades clave

- Una formula tiene muchas versiones.
- Solo una version publicada debe estar vigente por contexto.
- Una ejecucion usa una version especifica.
- Un item de cotizacion puede tener un calculo asociado.

### 10.3 Indices importantes

- Formula por tenant y codigo.
- FormulaVersion por formula, estado y version.
- FormulaAssignment por producto, organizacion y vigencia.
- CalculationRun por tenant, proyecto y fecha.
- CalculationRun por quote_item.

Razon:

- Auditoria y soporte necesitan reproducir por que se calculo un precio o consumo.

---

## 11. Precios y condiciones comerciales

### 11.1 Entidades

#### Currency

Catalogo global de monedas.

Relaciones:

- Currency 1:N PriceList.
- Currency 1:N ExchangeRate.

#### ExchangeRate

Tasa de cambio por fecha y fuente.

Relaciones:

- Currency 1:N ExchangeRate como moneda origen o destino.

#### CostList

Lista de costos del fabricante.

Relaciones:

- Tenant 1:N CostList.
- CostList 1:N CostListVersion.

#### CostListVersion

Version de costos.

Relaciones:

- CostList 1:N CostListVersion.
- CostListVersion 1:N CostItem.

#### CostItem

Costo por producto, material, componente, accesorio o motor.

Relaciones:

- CostListVersion 1:N CostItem.
- Product 0..1:N CostItem.
- Material 0..1:N CostItem.
- Accessory 0..1:N CostItem.
- Motor 0..1:N CostItem.

#### PriceList

Lista de precios comercial.

Relaciones:

- Tenant 1:N PriceList.
- CommercialOrganization 0..1:N PriceList.
- PriceList 1:N PriceListVersion.

Tipos:

- Mayorista.
- Sugerida.
- Distribuidor.
- Cliente final.
- Promocional.

#### PriceListVersion

Version publicada o borrador de lista de precios.

Relaciones:

- PriceList 1:N PriceListVersion.
- PriceListVersion 1:N PriceItem.
- QuoteVersion 0..N:1 PriceListVersion.

#### PriceItem

Precio o regla de precio para producto, material, accesorio o servicio.

Relaciones:

- PriceListVersion 1:N PriceItem.

#### MarginPolicy

Politica de margen.

Relaciones:

- Tenant 1:N MarginPolicy.
- CommercialOrganization 0..1:N MarginPolicy.
- ProductLine 0..1:N MarginPolicy.
- Product 0..1:N MarginPolicy.

#### DiscountPolicy

Politica de descuentos permitidos.

Relaciones:

- Tenant 1:N DiscountPolicy.
- Role 0..1:N DiscountPolicy.
- CommercialOrganization 0..1:N DiscountPolicy.

#### TaxPolicy

Politica tributaria.

Relaciones:

- Tenant 1:N TaxPolicy.
- Country 1:N TaxPolicy.
- ProductLine 0..1:N TaxPolicy.

#### PaymentTerm

Condicion de pago.

Relaciones:

- Tenant 1:N PaymentTerm.
- CommercialAgreement 0..1:N PaymentTerm.
- QuoteVersion 0..N:1 PaymentTerm.

### 11.2 Cardinalidades clave

- Una lista tiene muchas versiones.
- Una version tiene muchos items.
- Una cotizacion debe referenciar la version usada.
- Un distribuidor puede tener lista propia sin modificar costos del fabricante.
- Un costo puede alimentar varios precios comerciales.

### 11.3 Indices importantes

- PriceList por tenant, organizacion, tipo y estado.
- PriceListVersion por lista, estado y vigencia.
- PriceItem por version y entidad objetivo.
- CostListVersion por tenant, estado y vigencia.
- MarginPolicy por tenant, organizacion, linea y producto.
- DiscountPolicy por tenant, rol y organizacion.
- TaxPolicy por pais, tenant y vigencia.

Razon:

- Cotizar requiere resolver costos, precios, margenes, descuentos e impuestos rapidamente.

---

## 12. Proyectos

### 12.1 Entidades

#### Project

Agregado central del ciclo comercial-operativo.

Relaciones:

- Tenant 1:N Project.
- CommercialOrganization 1:N Project.
- Customer 1:N Project.
- User 0..1:N Project como responsable comercial.
- Project 1:N ProjectParticipant.
- Project 1:N ProjectStageHistory.
- Project 1:N ProjectTimelineEvent.
- Project 1:N ProjectDocument.
- Project 1:N Quote.
- Project 1:N MeasurementSet.
- Project 1:N ProductionOrder.
- Project 1:N InstallationOrder.
- Project 1:N Invoice.
- Project 1:N Payment.
- Project 1:N Warranty.

#### ProjectParticipant

Participante interno o externo del proyecto.

Relaciones:

- Project 1:N ProjectParticipant.
- User 0..1:N ProjectParticipant.
- Contact 0..1:N ProjectParticipant.

#### ProjectStageHistory

Historial de estados del proyecto.

Relaciones:

- Project 1:N ProjectStageHistory.
- User 1:N ProjectStageHistory.

#### ProjectTimelineEvent

Evento visible en linea de tiempo.

Relaciones:

- Project 1:N ProjectTimelineEvent.

#### ProjectDocument

Relacion del proyecto con documentos generados o cargados.

Relaciones:

- Project 1:N ProjectDocument.
- Document 1:N ProjectDocument.

#### ProjectNote

Nota del proyecto.

Relaciones:

- Project 1:N ProjectNote.
- User 1:N ProjectNote.

### 12.2 Cardinalidades clave

- Un cliente puede tener muchos proyectos.
- Un proyecto pertenece a un cliente.
- Un proyecto puede tener muchas cotizaciones.
- Un proyecto puede tener muchas ordenes operativas.
- Un proyecto tiene un estado actual y un historial de estados.

### 12.3 Indices importantes

- Project por tenant, organizacion y estado.
- Project por cliente.
- Project por responsable comercial.
- Project por fecha de creacion.
- Project por fecha prometida.
- ProjectStageHistory por proyecto y fecha.
- ProjectTimelineEvent por proyecto y fecha.

Razon:

- El proyecto sera la consulta mas usada del sistema.
- Se requieren tableros por estado, responsable, fecha y organizacion.

---

## 13. Visitas tecnicas y mediciones

### 13.1 Entidades

#### SiteVisit

Visita comercial o tecnica.

Relaciones:

- Project 1:N SiteVisit.
- User 0..1:N SiteVisit como medidor o asesor.
- Address 0..1:N SiteVisit.

#### MeasurementSet

Conjunto de medidas de un proyecto.

Relaciones:

- Project 1:N MeasurementSet.
- MeasurementSet 1:N Room.
- MeasurementSet 1:N MeasurementApproval.

Estados:

- Preliminar.
- Tomada.
- En revision.
- Aprobada.
- Rechazada.

#### Room

Ambiente dentro del proyecto.

Relaciones:

- MeasurementSet 1:N Room.
- Room 1:N Opening.

#### Opening

Ventana, vano o punto de instalacion.

Relaciones:

- Room 1:N Opening.
- Opening 1:N Measurement.
- Opening 1:N TechnicalEvidence.

#### Measurement

Medida especifica.

Relaciones:

- Opening 1:N Measurement.

Tipos:

- Ancho.
- Alto.
- Profundidad.
- Altura de instalacion.

#### TechnicalEvidence

Foto, video o evidencia tecnica.

Relaciones:

- Opening 1:N TechnicalEvidence.
- SiteVisit 0..1:N TechnicalEvidence.

#### MeasurementApproval

Aprobacion de medidas.

Relaciones:

- MeasurementSet 1:N MeasurementApproval.
- User 1:N MeasurementApproval.

### 13.2 Cardinalidades clave

- Un proyecto puede tener varias visitas.
- Un proyecto puede tener varios conjuntos de medidas.
- Solo un conjunto de medidas debe estar aprobado para produccion por version de cotizacion.
- Un ambiente tiene muchos vanos.
- Un vano tiene muchas medidas y evidencias.

### 13.3 Indices importantes

- SiteVisit por proyecto y fecha.
- SiteVisit por usuario asignado y estado.
- MeasurementSet por proyecto y estado.
- Room por measurement_set.
- Opening por room.
- TechnicalEvidence por opening.

Razon:

- Medidas son criticas para evitar reprocesos.
- Instaladores, vendedores y produccion consultaran esta informacion constantemente.

---

## 14. Cotizaciones

### 14.1 Entidades

#### Quote

Contenedor de cotizaciones de un proyecto.

Relaciones:

- Project 1:N Quote.
- Quote 1:N QuoteVersion.

#### QuoteVersion

Version especifica de una cotizacion.

Relaciones:

- Quote 1:N QuoteVersion.
- PriceListVersion 0..1:N QuoteVersion.
- PaymentTerm 0..1:N QuoteVersion.
- MeasurementSet 0..1:N QuoteVersion.
- QuoteVersion 1:N QuoteItem.
- QuoteVersion 1:N QuoteAdjustment.
- QuoteVersion 1:N QuoteApproval.
- QuoteVersion 1:0..1 QuoteSnapshot.

Estados:

- Draft.
- Sent.
- Negotiation.
- Approved.
- Rejected.
- Expired.
- Cancelled.

#### QuoteItem

Item cotizado.

Relaciones:

- QuoteVersion 1:N QuoteItem.
- Product 1:N QuoteItem.
- ProductConfiguration 1:1 QuoteItem.
- CalculationRun 0..1:1 QuoteItem.

#### ProductConfiguration

Configuracion concreta del producto para ese item.

Relaciones:

- QuoteItem 1:1 ProductConfiguration.
- ProductConfiguration N:1 Material.
- ProductConfiguration 0..1:N Motor.
- ProductConfiguration N:M Accessory.
- Opening 0..1:N ProductConfiguration.

#### QuoteAdjustment

Descuento, recargo o ajuste.

Relaciones:

- QuoteVersion 1:N QuoteAdjustment.
- User 0..1:N QuoteAdjustment como aprobador.

#### QuoteApproval

Aprobacion comercial o tecnica.

Relaciones:

- QuoteVersion 1:N QuoteApproval.
- User 1:N QuoteApproval.

#### QuoteSnapshot

Snapshot final de version enviada o aprobada.

Relaciones:

- QuoteVersion 1:0..1 QuoteSnapshot.

Incluye:

- Datos de cliente.
- Datos de emisor.
- Items.
- Precios.
- Impuestos.
- Condiciones.
- Formula y lista usadas.

### 14.2 Cardinalidades clave

- Un proyecto puede tener muchas cotizaciones.
- Una cotizacion puede tener muchas versiones.
- Una version puede tener muchos items.
- Un item tiene una configuracion.
- Una version aprobada debe guardar snapshot.

### 14.3 Indices importantes

- Quote por proyecto.
- QuoteVersion por quote, version y estado.
- QuoteVersion por tenant, organizacion y estado.
- QuoteItem por quote_version.
- QuoteItem por producto.
- QuoteApproval por quote_version y estado.

Razon:

- Se consultaran versiones, aprobaciones y cotizaciones vencidas con frecuencia.

---

## 15. Produccion

### 15.1 Entidades

#### ProductionOrder

Orden de produccion.

Relaciones:

- Project 1:N ProductionOrder.
- QuoteVersion 1:0..N ProductionOrder.
- ProductionOrder 1:N ProductionItem.
- ProductionOrder 1:N WorkOrder.
- ProductionOrder 1:N QualityCheck.

#### ProductionItem

Producto o item a fabricar.

Relaciones:

- ProductionOrder 1:N ProductionItem.
- QuoteItem 0..1:1 ProductionItem.
- Product 1:N ProductionItem.

#### BillOfMaterials

Lista de materiales calculados.

Relaciones:

- ProductionItem 1:1 BillOfMaterials.
- BillOfMaterials 1:N BillOfMaterialsLine.

#### BillOfMaterialsLine

Material, componente o accesorio requerido.

Relaciones:

- BillOfMaterials 1:N BillOfMaterialsLine.
- Material 0..1:N BillOfMaterialsLine.
- Component 0..1:N BillOfMaterialsLine.
- Accessory 0..1:N BillOfMaterialsLine.

#### WorkOrder

Orden de trabajo interna.

Relaciones:

- ProductionOrder 1:N WorkOrder.
- WorkOrder 1:N ProductionTask.

#### ProductionTask

Tarea de produccion.

Relaciones:

- WorkOrder 1:N ProductionTask.
- User 0..1:N ProductionTask como asignado.

#### QualityCheck

Control de calidad.

Relaciones:

- ProductionOrder 1:N QualityCheck.
- ProductionItem 0..1:N QualityCheck.
- User 1:N QualityCheck.

#### ProductionIncident

Incidencia o reproceso.

Relaciones:

- ProductionOrder 1:N ProductionIncident.
- ProductionItem 0..1:N ProductionIncident.

### 15.2 Cardinalidades clave

- Una cotizacion aprobada puede generar una o varias ordenes de produccion.
- Una orden tiene muchos items.
- Un item tiene una lista de materiales.
- Una orden puede tener muchos controles de calidad.
- Una orden puede tener muchas incidencias.

### 15.3 Indices importantes

- ProductionOrder por tenant, estado y fecha prometida.
- ProductionOrder por proyecto.
- ProductionItem por producto y estado.
- WorkOrder por production_order y estado.
- ProductionTask por usuario asignado y estado.
- QualityCheck por production_order.

Razon:

- Produccion requiere tableros por prioridad, fecha, estado y responsable.

---

## 16. Inventario y compras

### 16.1 Entidades

#### Warehouse

Bodega o ubicacion de inventario.

Relaciones:

- Tenant 1:N Warehouse.
- Branch 0..1:N Warehouse.

#### InventoryItem

Item controlado en inventario.

Relaciones:

- Tenant 1:N InventoryItem.
- Material 0..1:1 InventoryItem.
- Component 0..1:1 InventoryItem.
- Accessory 0..1:1 InventoryItem.
- Motor 0..1:1 InventoryItem.

#### StockBalance

Existencia por bodega e item.

Relaciones:

- Warehouse 1:N StockBalance.
- InventoryItem 1:N StockBalance.

#### StockMovement

Movimiento de inventario.

Relaciones:

- InventoryItem 1:N StockMovement.
- Warehouse 1:N StockMovement.
- ProductionOrder 0..1:N StockMovement.
- User 1:N StockMovement.

Tipos:

- Entrada.
- Salida.
- Ajuste.
- Reserva.
- Liberacion.
- Transferencia.

#### InventoryReservation

Reserva para produccion o proyecto.

Relaciones:

- InventoryItem 1:N InventoryReservation.
- ProductionOrder 0..1:N InventoryReservation.
- Project 0..1:N InventoryReservation.

#### Lot

Lote de material o componente.

Relaciones:

- InventoryItem 1:N Lot.
- Lot 1:N StockMovement.

#### Supplier

Proveedor.

Relaciones:

- Tenant 1:N Supplier.
- Supplier 1:N PurchaseOrder.

#### PurchaseOrder

Orden de compra.

Relaciones:

- Tenant 1:N PurchaseOrder.
- Supplier 1:N PurchaseOrder.
- PurchaseOrder 1:N PurchaseOrderLine.

#### PurchaseOrderLine

Linea de orden de compra.

Relaciones:

- PurchaseOrder 1:N PurchaseOrderLine.
- InventoryItem 1:N PurchaseOrderLine.

### 16.2 Cardinalidades clave

- Una bodega tiene muchos saldos.
- Un item puede existir en muchas bodegas.
- Un movimiento afecta un item y una bodega.
- Una orden de produccion puede reservar muchos items.
- Un proveedor puede tener muchas ordenes de compra.

### 16.3 Indices importantes

- InventoryItem por tenant, tipo y codigo.
- StockBalance por warehouse e inventory_item.
- StockMovement por tenant, item, fecha.
- StockMovement por production_order.
- InventoryReservation por production_order y estado.
- Lot por inventory_item y codigo.
- PurchaseOrder por supplier y estado.

Razon:

- Inventario requiere trazabilidad y consultas rapidas de disponibilidad.

---

## 17. Despacho e instalacion

### 17.1 Entidades

#### DispatchOrder

Orden de despacho.

Relaciones:

- Project 1:N DispatchOrder.
- ProductionOrder 0..1:N DispatchOrder.
- DispatchOrder 1:N DeliveryPackage.

#### DeliveryPackage

Paquete o unidad enviada.

Relaciones:

- DispatchOrder 1:N DeliveryPackage.
- ProductionItem 0..N DeliveryPackage.

#### Shipment

Envio o transporte.

Relaciones:

- DispatchOrder 1:0..1 Shipment.
- Carrier 0..1:N Shipment.

#### Carrier

Transportador interno o externo.

Relaciones:

- Tenant 1:N Carrier.

#### InstallationOrder

Orden de instalacion.

Relaciones:

- Project 1:N InstallationOrder.
- DispatchOrder 0..1:N InstallationOrder.
- InstallationOrder 1:N InstallationTask.
- InstallationOrder 1:N InstallationEvidence.

#### InstallationTask

Tarea especifica de instalacion.

Relaciones:

- InstallationOrder 1:N InstallationTask.
- User 0..1:N InstallationTask como instalador.

#### InstallerAssignment

Asignacion de instaladores.

Relaciones:

- InstallationOrder 1:N InstallerAssignment.
- User 1:N InstallerAssignment.

#### InstallationEvidence

Fotos, actas, firma o evidencias.

Relaciones:

- InstallationOrder 1:N InstallationEvidence.
- Document 0..1:N InstallationEvidence.

#### CompletionCertificate

Acta de entrega o conformidad.

Relaciones:

- InstallationOrder 1:0..1 CompletionCertificate.
- Document 1:1 CompletionCertificate.

### 17.2 Cardinalidades clave

- Un proyecto puede tener varios despachos e instalaciones.
- Un despacho puede tener varios paquetes.
- Una instalacion puede tener varios instaladores.
- Una instalacion puede generar un acta de cierre.

### 17.3 Indices importantes

- DispatchOrder por proyecto y estado.
- DispatchOrder por fecha programada.
- InstallationOrder por proyecto y estado.
- InstallationOrder por fecha programada.
- InstallerAssignment por usuario y fecha.
- InstallationEvidence por installation_order.

Razon:

- Instalacion necesita agenda por instalador, fecha y estado.

---

## 18. Finanzas, facturacion y pagos

### 18.1 Entidades

#### Invoice

Factura o documento fiscal.

Relaciones:

- Tenant 1:N Invoice.
- CommercialOrganization 1:N Invoice como emisor.
- Customer 1:N Invoice.
- Project 0..1:N Invoice.
- Invoice 1:N InvoiceLine.
- Invoice 1:N PaymentAllocation.

#### InvoiceLine

Linea de factura.

Relaciones:

- Invoice 1:N InvoiceLine.
- QuoteItem 0..1:N InvoiceLine.
- Product 0..1:N InvoiceLine.

#### ElectronicInvoiceSubmission

Envio a proveedor fiscal.

Relaciones:

- Invoice 1:N ElectronicInvoiceSubmission.

#### Payment

Pago recibido.

Relaciones:

- Tenant 1:N Payment.
- CommercialOrganization 1:N Payment como receptor.
- Customer 1:N Payment.
- Project 0..1:N Payment.
- Payment 1:N PaymentAllocation.

#### PaymentAllocation

Aplicacion de un pago a factura, anticipo o saldo.

Relaciones:

- Payment 1:N PaymentAllocation.
- Invoice 0..1:N PaymentAllocation.
- Project 0..1:N PaymentAllocation.

#### Deposit

Anticipo relacionado a proyecto.

Relaciones:

- Project 1:N Deposit.
- Payment 0..1:1 Deposit.

#### PaymentPlan

Plan de pagos.

Relaciones:

- Project 0..1:1 PaymentPlan.
- PaymentPlan 1:N PaymentSchedule.

#### PaymentSchedule

Cuota esperada.

Relaciones:

- PaymentPlan 1:N PaymentSchedule.

#### AccountReceivable

Cuenta por cobrar.

Relaciones:

- Customer 1:N AccountReceivable.
- Project 0..1:N AccountReceivable.
- Invoice 0..1:1 AccountReceivable.

#### CreditNote

Nota credito.

Relaciones:

- Invoice 1:N CreditNote.

### 18.2 Cardinalidades clave

- Un proyecto puede tener muchas facturas.
- Una factura tiene muchas lineas.
- Un pago puede aplicarse a una o varias facturas.
- Una factura puede pagarse con varios pagos.
- Un proyecto puede tener muchos anticipos.

### 18.3 Indices importantes

- Invoice por tenant, emisor, estado y fecha.
- Invoice por numero fiscal.
- Invoice por customer.
- Payment por tenant, receptor y fecha.
- PaymentAllocation por invoice y payment.
- AccountReceivable por customer, estado y vencimiento.
- Deposit por project.

Razon:

- Finanzas requiere conciliacion, cartera y busqueda por numero fiscal.

---

## 19. Garantias y postventa

### 19.1 Entidades

#### WarrantyPolicy

Politica de garantia.

Relaciones:

- Tenant 1:N WarrantyPolicy.
- Product 0..1:N WarrantyPolicy.
- Motor 0..1:N WarrantyPolicy.
- ProductLine 0..1:N WarrantyPolicy.

#### Warranty

Garantia emitida.

Relaciones:

- Project 1:N Warranty.
- Customer 1:N Warranty.
- Product 0..1:N Warranty.
- InstallationOrder 0..1:N Warranty.

#### Claim

Reclamo o solicitud de garantia.

Relaciones:

- Warranty 0..1:N Claim.
- Project 1:N Claim.
- Customer 1:N Claim.
- Claim 1:N ServiceOrder.

#### ServiceOrder

Orden de servicio postventa.

Relaciones:

- Claim 1:N ServiceOrder.
- User 0..1:N ServiceOrder como tecnico asignado.
- ServiceOrder 1:N PostSaleEvidence.

#### ReplacementPart

Repuesto usado en servicio.

Relaciones:

- ServiceOrder 1:N ReplacementPart.
- InventoryItem 0..1:N ReplacementPart.

#### PostSaleEvidence

Evidencia de servicio.

Relaciones:

- ServiceOrder 1:N PostSaleEvidence.

### 19.2 Cardinalidades clave

- Un proyecto puede generar varias garantias.
- Una garantia puede tener varios reclamos.
- Un reclamo puede generar varias ordenes de servicio.
- Una orden de servicio puede usar varios repuestos.

### 19.3 Indices importantes

- Warranty por proyecto, cliente y vigencia.
- Claim por tenant, estado y fecha.
- Claim por responsabilidad.
- ServiceOrder por tecnico, fecha y estado.

Razon:

- Postventa requiere seguimiento por cliente, proyecto, garantia y causa raiz.

---

## 20. Documentos y archivos

### 20.1 Entidades

#### DocumentTemplate

Plantilla de documento.

Relaciones:

- Tenant 1:N DocumentTemplate.
- CommercialOrganization 0..1:N DocumentTemplate.
- DocumentTemplate 1:N DocumentTemplateVersion.

Tipos:

- Cotizacion.
- Factura.
- Garantia.
- Acta de instalacion.
- Orden de produccion.

#### DocumentTemplateVersion

Version de plantilla.

Relaciones:

- DocumentTemplate 1:N DocumentTemplateVersion.

#### Document

Documento generado o cargado.

Relaciones:

- Tenant 1:N Document.
- Project 0..1:N Document.
- Customer 0..1:N Document.
- QuoteVersion 0..1:N Document.
- Invoice 0..1:N Document.
- Warranty 0..1:N Document.

#### FileAsset

Archivo fisico almacenado.

Relaciones:

- Document 0..1:1 FileAsset.
- TechnicalEvidence 0..1:1 FileAsset.
- InstallationEvidence 0..1:1 FileAsset.

#### DocumentSignature

Firma o aceptacion.

Relaciones:

- Document 1:N DocumentSignature.

### 20.2 Cardinalidades clave

- Una plantilla tiene muchas versiones.
- Un documento usa una version de plantilla.
- Un proyecto puede tener muchos documentos.
- Un archivo puede respaldar un documento o evidencia.

### 20.3 Indices importantes

- Document por tenant, tipo y fecha.
- Document por proyecto.
- Document por entidad relacionada.
- DocumentTemplate por tenant, tipo y estado.
- FileAsset por checksum o storage_key.

Razon:

- Documentos son parte legal y comercial del negocio.

---

## 21. Notificaciones, tareas y agenda

### 21.1 Entidades

#### Task

Tarea operativa o comercial.

Relaciones:

- Tenant 1:N Task.
- Project 0..1:N Task.
- Customer 0..1:N Task.
- User 0..1:N Task como asignado.

#### CalendarEvent

Evento de agenda.

Relaciones:

- Tenant 1:N CalendarEvent.
- Project 0..1:N CalendarEvent.
- User N:M CalendarEvent.

#### Notification

Notificacion generada.

Relaciones:

- Tenant 1:N Notification.
- User 0..1:N Notification.
- Customer 0..1:N Notification si es externa.

#### NotificationTemplate

Plantilla de comunicacion.

Relaciones:

- Tenant 1:N NotificationTemplate.

#### DeliveryLog

Registro de envio.

Relaciones:

- Notification 1:N DeliveryLog.

### 21.2 Indices importantes

- Task por usuario, estado y fecha.
- CalendarEvent por usuario y rango de fecha.
- Notification por usuario y estado.
- DeliveryLog por notification y estado.

Razon:

- Seguimiento comercial y operativo depende de tareas y recordatorios.

---

## 22. Auditoria y eventos

### 22.1 Entidades

#### AuditLog

Registro de accion importante.

Relaciones:

- Tenant 0..1:N AuditLog.
- User 0..1:N AuditLog.

Incluye:

- Entidad.
- Accion.
- Valores anteriores.
- Valores nuevos.
- Motivo.
- IP o dispositivo.

#### DomainEvent

Evento de negocio ocurrido.

Relaciones:

- Tenant 1:N DomainEvent.
- Project 0..1:N DomainEvent.

Ejemplos:

- QuoteApproved.
- PaymentReceived.
- ProductionOrderCreated.
- InstallationCompleted.

#### IntegrationOutbox

Evento pendiente para integracion o procesamiento asincronico.

Relaciones:

- DomainEvent 0..1:1 IntegrationOutbox.

### 22.2 Indices importantes

- AuditLog por tenant, entidad y fecha.
- AuditLog por usuario y fecha.
- DomainEvent por tenant, tipo y fecha.
- IntegrationOutbox por estado y fecha.

Razon:

- Auditoria, trazabilidad y procesamiento asincronico son esenciales en ERP.

---

## 23. Catalogos del sistema

### 23.1 Catalogos globales

Estos catalogos pueden ser compartidos por toda la plataforma:

- Paises.
- Estados o departamentos.
- Ciudades.
- Monedas.
- Idiomas.
- Zonas horarias.
- Tipos de documento fiscal.
- Tipos de impuesto.
- Unidades de medida.
- Tipos de archivo.

Decision:

- Son globales porque no dependen de un fabricante especifico.
- Deben permitir extensiones por pais cuando sea necesario.

### 23.2 Catalogos por tenant

Catalogos configurables por fabricante:

- Lineas de producto.
- Colecciones.
- Productos.
- Materiales.
- Colores.
- Accesorios.
- Motores.
- Componentes.
- Bodegas.
- Proveedores.
- Formulas.
- Listas de costos.
- Listas de precios.
- Politicas de descuento.
- Politicas de margen.
- Politicas de garantia.
- Plantillas de documento.
- Estados de proyecto.
- Motivos de perdida.
- Causas de garantia.
- Canales de venta.
- Origenes de lead.

Decision:

- Son por tenant porque cada fabricante tiene catalogo, politicas y procesos propios.

### 23.3 Catalogos por organizacion comercial

Catalogos configurables por distribuidor o canal:

- Vendedores.
- Sucursales.
- Clientes.
- Listas de precios propias.
- Margenes propios.
- Plantillas con marca.
- Condiciones comerciales locales.
- Zonas de cobertura.

Decision:

- El distribuidor necesita independencia comercial sin modificar el nucleo del fabricante.

---

## 24. Tablas maestras principales

### 24.1 Maestros de plataforma

- PlatformAccount.
- Tenant.
- Plan.
- Feature.
- Subscription.

### 24.2 Maestros organizacionales

- CommercialOrganization.
- ManufacturerProfile.
- DistributorProfile.
- Branch.
- BrandIdentity.
- CommercialAgreement.

### 24.3 Maestros de seguridad

- User.
- UserMembership.
- Role.
- Permission.
- AccessScope.
- UserRoleAssignment.

### 24.4 Maestros comerciales

- LeadSource.
- SalesChannel.
- Customer.
- Contact.
- Address.
- CustomerSegment.

### 24.5 Maestros de catalogo

- ProductLine.
- Collection.
- Product.
- Material.
- Color.
- Accessory.
- Motor.
- Component.
- TechnicalRule.
- ProductAvailability.

### 24.6 Maestros de precios

- Currency.
- ExchangeRate.
- CostList.
- PriceList.
- MarginPolicy.
- DiscountPolicy.
- TaxPolicy.
- PaymentTerm.

### 24.7 Maestros operativos

- Warehouse.
- InventoryItem.
- Supplier.
- Carrier.
- WarrantyPolicy.
- DocumentTemplate.

---

## 25. Relaciones principales resumidas

| Relacion | Cardinalidad | Decision |
| --- | --- | --- |
| Tenant -> CommercialOrganization | 1:N | Un fabricante puede tener muchos distribuidores y canales. |
| CommercialOrganization -> Customer | 1:N | Cada distribuidor gestiona sus clientes. |
| Customer -> Project | 1:N | Un cliente puede tener multiples proyectos. |
| Project -> Quote | 1:N | Un proyecto puede tener varias cotizaciones. |
| Quote -> QuoteVersion | 1:N | Cada negociacion genera versiones. |
| QuoteVersion -> QuoteItem | 1:N | Una cotizacion contiene varios productos. |
| Product -> Material | N:M | Un producto puede usar varios materiales y viceversa. |
| Product -> Formula | N:M versionada | La formula puede variar por contexto y vigencia. |
| PriceList -> PriceListVersion | 1:N | Precios deben versionarse. |
| Project -> MeasurementSet | 1:N | Puede haber medidas preliminares y aprobadas. |
| Project -> ProductionOrder | 1:N | Puede producirse por fases. |
| ProductionOrder -> ProductionItem | 1:N | Una orden contiene items fabricables. |
| ProductionItem -> BillOfMaterials | 1:1 | Cada item debe conocer materiales requeridos. |
| Project -> InstallationOrder | 1:N | Puede instalarse por etapas. |
| Project -> Invoice | 1:N | Puede facturarse parcial o totalmente. |
| Invoice -> Payment | N:M | Pagos pueden cubrir varias facturas y viceversa. |
| Project -> Warranty | 1:N | Puede haber garantias por producto o instalacion. |

---

## 26. Indices conceptuales prioritarios

### 26.1 Indices multi-tenant obligatorios

Todas las entidades operativas deben considerar indices por:

- `tenant_id`.
- `tenant_id + status`.
- `tenant_id + created_at`.

Razon:

- Casi todas las consultas estaran aisladas por fabricante.

### 26.2 Indices por organizacion comercial

Entidades comerciales deben indexar:

- `tenant_id + commercial_organization_id`.
- `tenant_id + commercial_organization_id + status`.

Aplican a:

- Clientes.
- Leads.
- Proyectos.
- Cotizaciones.
- Pagos.
- Facturas.
- Listas de precios.

Razon:

- Los distribuidores deben ver solo su operacion.

### 26.3 Indices de proyecto

Prioritarios:

- Proyecto por cliente.
- Proyecto por responsable.
- Proyecto por estado.
- Proyecto por fecha prometida.
- Proyecto por organizacion.

Razon:

- El proyecto es la pantalla central del ERP.

### 26.4 Indices de cotizacion

Prioritarios:

- Cotizacion por proyecto.
- Version por estado.
- Version por vigencia.
- Version aprobada por proyecto.

Razon:

- Se consultan cotizaciones vencidas, aprobadas y en negociacion.

### 26.5 Indices de produccion e instalacion

Prioritarios:

- Orden de produccion por estado y fecha prometida.
- Tarea por responsable y estado.
- Instalacion por instalador y fecha.
- Despacho por fecha y estado.

Razon:

- Operacion diaria se organiza por agenda, estado y responsable.

### 26.6 Indices financieros

Prioritarios:

- Factura por numero fiscal.
- Factura por cliente.
- Factura por estado y fecha.
- Pago por fecha y receptor.
- Cartera por vencimiento.

Razon:

- Finanzas requiere conciliacion, cobranza y trazabilidad fiscal.

### 26.7 Indices de catalogo y precio

Prioritarios:

- Producto por codigo y estado.
- Material por codigo y coleccion.
- Lista de precios por vigencia.
- Item de precio por version y producto.
- Formula publicada por producto y vigencia.

Razon:

- Cotizar debe ser rapido y confiable.

---

## 27. Decisiones importantes explicadas

### 27.1 Por que no duplicar productos por distribuidor

Duplicar productos por distribuidor generaria inconsistencias cuando cambien materiales, formulas o disponibilidad.

Decision:

- El producto vive en el catalogo del fabricante.
- El distribuidor configura precio, margen, descuento y marca, no el producto tecnico.

### 27.2 Por que usar CommercialOrganization

El distribuidor necesita independencia comercial, pero no aislamiento completo de fabricante.

Decision:

- CommercialOrganization representa distribuidor, sucursal, venta directa o aliado.

Beneficio:

- Un solo modelo soporta venta directa y venta indirecta.

### 27.3 Por que versionar precios y formulas

Una cotizacion enviada debe conservar su logica original.

Decision:

- QuoteVersion referencia PriceListVersion y FormulaVersion.
- QuoteSnapshot conserva el resultado emitido.

### 27.4 Por que Invoice y Payment son N:M

En la practica, un pago puede cubrir varias facturas y una factura puede pagarse en varios abonos.

Decision:

- Usar PaymentAllocation como entidad intermedia conceptual.

### 27.5 Por que MeasurementSet es versionado por proyecto

Un proyecto puede tener medidas preliminares, medidas corregidas y medidas aprobadas.

Decision:

- MeasurementSet agrupa versiones de medidas.
- QuoteVersion y ProductionOrder deben referenciar medidas aprobadas.

### 27.6 Por que Document no reemplaza las entidades

Un PDF no debe ser la fuente del dato.

Decision:

- Document conserva evidencia legal o comercial.
- Las entidades canonicas conservan la informacion operativa.

---

## 28. Riesgos de datos a evitar

1. Guardar clientes duplicados por cada cotizacion.
2. Copiar catalogos completos a cada distribuidor.
3. Permitir producir sin referencia a cotizacion aprobada.
4. Recalcular cotizaciones historicas con precios actuales.
5. Mezclar costo fabricante con precio distribuidor.
6. No separar emisor fiscal de fabricante real.
7. No modelar pagos parciales.
8. No guardar evidencia de instalacion.
9. No registrar version de medidas.
10. No auditar cambios de precios, costos y descuentos.

---

## 29. Criterios de aprobacion del modelo conceptual

Antes de escribir SQL, se debe aprobar:

- Tenant como fabricante.
- CommercialOrganization como distribuidor, sucursal o venta directa.
- Project como entidad central.
- Versionamiento de cotizaciones, precios, formulas y medidas.
- Separacion entre datos canonicos y snapshots.
- Relacion N:M entre facturas y pagos.
- Catalogo tecnico separado de precios.
- Indices multi-tenant obligatorios.
- Catalogos globales, por tenant y por organizacion.

Solo despues de aprobar este modelo debe disenarse el modelo logico fisico y las migraciones SQL.
