# PERSIANAS ERP

## Objetivo

Construir una plataforma SaaS profesional especializada en fabricantes, distribuidores y comercializadores de persianas, cortinas, toldos y productos relacionados.

El sistema NO sera unicamente un cotizador.

Sera un ERP modular que permita administrar todo el ciclo comercial, operativo y financiero.

Debe disenarse pensando en soportar cientos de fabricantes y miles de distribuidores.

---

## Modelo de Negocio

La plataforma debe soportar diferentes tipos de empresa.

### Fabricante

Es propietario de los productos.

Puede crear:

- Catalogos
- Colecciones
- Materiales
- Accesorios
- Motores
- Formulas
- Distribuidores

Puede vender:

- Directamente al consumidor final
- A distribuidores

---

### Distribuidor

Es cliente del fabricante.

Tiene su propia empresa.

Tiene su propio logo.

Tiene sus propios vendedores.

Tiene sus propios clientes.

Cotiza usando los productos del fabricante.

Puede agregar margenes de utilidad.

Puede configurar precios propios.

Puede aplicar descuentos autorizados.

Puede generar documentos con su identidad corporativa.

Nunca modifica el costo del fabricante.

---

### Cliente Final

Solo recibe:

- Cotizaciones
- Facturas
- Garantias

No accede al sistema.

---

## Arquitectura

El sistema debe ser Multi-Tenant.

Cada fabricante sera un Tenant.

Cada Tenant tendra:

- Usuarios
- Roles
- Distribuidores
- Productos
- Clientes
- Cotizaciones
- Produccion
- Instalacion
- Inventario
- Facturacion

---

## Flujo General

```text
Prospecto
↓
Cliente
↓
Visita Tecnica
↓
Medidas
↓
Cotizacion
↓
Negociacion
↓
Aprobacion
↓
Anticipo
↓
Orden de Produccion
↓
Fabricacion
↓
Control Calidad
↓
Despacho
↓
Instalacion
↓
Garantia
↓
Proyecto Cerrado
```

---

## Proyecto

El proyecto NO gira alrededor de una cotizacion.

El proyecto gira alrededor de un PROYECTO.

Cada proyecto contiene:

- Cliente
- Productos
- Cotizacion
- Produccion
- Instalacion
- Facturacion
- Historial
- Documentos
- Pagos
- Garantias

---

## Roles

- Administrador Plataforma
- Administrador Fabricante
- Administrador Distribuidor
- Gerente Comercial
- Vendedor
- Medidor
- Supervisor
- Fabricante
- Instalador
- Auxiliar Administrativo

---

## Regla Fundamental

Una misma informacion debera visualizarse diferente dependiendo del usuario.

Ejemplo:

- El vendedor ve precios.
- El fabricante ve produccion.
- El instalador ve unicamente instalacion.
- El gerente ve indicadores.

Todos trabajan sobre el mismo proyecto.

Nunca debe duplicarse la informacion.

---

## Escalabilidad

El sistema debe construirse para soportar:

- Multiples fabricantes
- Miles de distribuidores
- Millones de cotizaciones
- Multiples monedas
- Multiples idiomas
- Aplicaciones moviles
- API publica
- Facturacion electronica
- Integraciones futuras

---

## Calidad

- Aplicar SOLID
- Arquitectura limpia
- DDD cuando sea apropiado
- Separacion clara entre Frontend, Backend y Dominio
- Codigo limpio
- Componentes reutilizables
- Escalable
- Documentado
