# 03 - Modelo de Negocio

## 1. Proposito del documento

Este documento describe el funcionamiento completo del negocio para fabricantes, distribuidores y comercializadores de persianas, cortinas, toldos y productos fabricados a medida.

El objetivo es entender como opera la industria antes de construir software. La plataforma debe reflejar la realidad comercial, tecnica, operativa y financiera del negocio, no imponer un flujo artificial de cotizacion.

---

## 2. Vision del negocio

El negocio de persianas y cortinas a medida combina venta consultiva, toma tecnica de medidas, configuracion de producto, fabricacion, logistica, instalacion y servicio postventa.

No se vende simplemente un producto terminado. Se vende una solucion medida para un espacio especifico, con restricciones tecnicas, preferencias esteticas, tiempos de entrega, condiciones comerciales y responsabilidades de instalacion.

La venta normalmente depende de:

- Confianza en el asesor.
- Exactitud de las medidas.
- Calidad de materiales.
- Cumplimiento de fechas.
- Claridad de precios.
- Manejo de expectativas.
- Buena instalacion.
- Garantia y soporte.

Por eso el sistema debe administrar un ciclo completo, desde el prospecto hasta la garantia.

---

## 3. Actores del negocio

### 3.1 Fabricante

El fabricante disena, compra, transforma, ensambla o produce los productos. Es el dueno del catalogo tecnico y del conocimiento productivo.

Responsabilidades:

- Definir productos y lineas.
- Definir colecciones, telas, colores, accesorios y motores.
- Definir restricciones tecnicas.
- Definir formulas de calculo.
- Definir costos y precios base.
- Definir tiempos de produccion.
- Administrar inventario.
- Fabricar pedidos.
- Controlar calidad.
- Despachar.
- Atender garantias de producto.
- Gestionar distribuidores.

Intereses:

- Vender mas volumen.
- Controlar costos.
- Reducir errores de fabricacion.
- Estandarizar procesos.
- Proteger informacion sensible.
- Mejorar cumplimiento.
- Medir rentabilidad por producto, canal y distribuidor.

### 3.2 Distribuidor

El distribuidor vende productos del fabricante bajo su propia marca o identidad comercial. Puede tener vendedores, showroom, instaladores propios o subcontratados.

Responsabilidades:

- Generar prospectos.
- Atender clientes finales.
- Realizar visitas comerciales.
- Tomar o coordinar medidas.
- Cotizar.
- Negociar.
- Cobrar anticipos.
- Coordinar instalacion.
- Dar la cara frente al cliente final.
- Administrar su margen comercial.

Intereses:

- Cotizar rapido y correctamente.
- Presentar documentos con su marca.
- Proteger su cartera de clientes.
- Controlar margenes.
- Evitar errores de medidas.
- Conocer estado de produccion.
- Cumplir fechas prometidas.

### 3.3 Cliente final

El cliente final compra la solucion para su vivienda, oficina, local, hotel, proyecto inmobiliario o institucion.

Responsabilidades:

- Entregar informacion del espacio.
- Permitir visita tecnica.
- Aprobar diseno, producto, color y precio.
- Pagar anticipo y saldos.
- Recibir instalacion.
- Reportar novedades o garantias.

Intereses:

- Entender que esta comprando.
- Recibir precio claro.
- Tener una fecha confiable.
- Obtener buena instalacion.
- Contar con garantia.
- Evitar sorpresas por medidas, colores o costos adicionales.

### 3.4 Vendedor o asesor comercial

Es quien convierte una oportunidad en negocio.

Responsabilidades:

- Contactar prospectos.
- Identificar necesidad.
- Recomendar productos.
- Coordinar visita.
- Preparar cotizacion.
- Dar seguimiento.
- Negociar condiciones.
- Cerrar venta.

Intereses:

- Responder rapido.
- Tener catalogo actualizado.
- Saber que puede vender.
- Aplicar descuentos sin perder control.
- Ver comisiones.
- No prometer algo que produccion no puede cumplir.

### 3.5 Medidor

Especialista encargado de tomar medidas reales del espacio.

Responsabilidades:

- Visitar el lugar.
- Medir ancho, alto, profundidad y condiciones del vano.
- Identificar obstrucciones.
- Validar tipo de instalacion.
- Registrar fotos.
- Registrar observaciones.
- Confirmar viabilidad tecnica.

Intereses:

- Tener agenda clara.
- Registrar medidas sin ambiguedad.
- Reducir reprocesos.
- Evitar responsabilidad por informacion incompleta.

### 3.6 Produccion

Equipo que convierte una venta aprobada en producto fabricado.

Responsabilidades:

- Recibir orden de produccion.
- Revisar medidas aprobadas.
- Validar disponibilidad de materiales.
- Cortar, ensamblar o preparar producto.
- Registrar avances.
- Reportar novedades.
- Entregar a calidad o despacho.

Intereses:

- Recibir informacion completa.
- Evitar cambios tardios.
- Reducir desperdicio.
- Cumplir tiempos.
- Priorizar correctamente.

### 3.7 Inventario y compras

Equipo responsable de materiales, accesorios, motores, telas, perfiles y repuestos.

Responsabilidades:

- Controlar existencias.
- Reservar materiales para pedidos.
- Registrar entradas y salidas.
- Comprar insumos.
- Gestionar lotes y proveedores.
- Alertar faltantes.

Intereses:

- Evitar vender productos sin material.
- Reducir quiebres de stock.
- Disminuir inventario muerto.
- Controlar costos de compra.

### 3.8 Instalador

Responsable de instalar el producto en el sitio del cliente.

Responsabilidades:

- Recibir orden de instalacion.
- Ver direccion, contacto y horario.
- Instalar productos.
- Registrar evidencias.
- Reportar novedades.
- Obtener conformidad del cliente.

Intereses:

- Tener informacion precisa.
- Evitar desplazamientos fallidos.
- Llevar productos completos.
- Documentar problemas no atribuibles a instalacion.

### 3.9 Administracion y finanzas

Gestiona documentos, pagos, facturacion y cartera.

Responsabilidades:

- Registrar anticipos.
- Emitir facturas.
- Controlar saldos.
- Aplicar retenciones o impuestos.
- Gestionar cartera.
- Conciliar pagos.
- Enviar documentos.

Intereses:

- Evitar ventas sin pago requerido.
- Facturar correctamente.
- Conocer saldos por proyecto.
- Reducir cartera vencida.

### 3.10 Gerencia

Necesita vision consolidada del negocio.

Responsabilidades:

- Definir estrategia comercial.
- Evaluar rentabilidad.
- Medir cumplimiento.
- Analizar vendedores, distribuidores y productos.
- Tomar decisiones de precios.
- Aprobar politicas.

Intereses:

- Ver indicadores confiables.
- Detectar cuellos de botella.
- Controlar descuentos.
- Mejorar margen.
- Escalar el negocio.

---

## 4. Canales de venta

### 4.1 Venta directa del fabricante

El fabricante vende al cliente final sin intermediario.

Caracteristicas:

- El fabricante controla toda la relacion.
- Usa su propia marca.
- Define precio final.
- Coordina medidas, produccion, instalacion y facturacion.

Ventajas:

- Mayor margen.
- Control total de experiencia.
- Relacion directa con cliente final.

Riesgos:

- Mayor carga comercial y operativa.
- Conflicto potencial con distribuidores.
- Necesidad de equipos de venta propios.

### 4.2 Venta por distribuidor

El distribuidor vende al cliente final usando productos del fabricante.

Caracteristicas:

- El distribuidor tiene su propia marca.
- El distribuidor maneja su cliente.
- El fabricante puede producir y despachar.
- La instalacion puede hacerla el distribuidor, el fabricante o un tercero.

Ventajas:

- Mayor cobertura comercial.
- Escalabilidad geografica.
- Menor costo comercial para el fabricante.

Riesgos:

- Promesas comerciales no alineadas con capacidad real.
- Errores de medidas.
- Descuentos excesivos.
- Falta de visibilidad del estado de pedidos.
- Conflictos por responsabilidad ante garantias.

### 4.3 Venta institucional o proyectos grandes

Incluye hoteles, constructoras, oficinas, hospitales, colegios o proyectos inmobiliarios.

Caracteristicas:

- Alto volumen.
- Negociacion larga.
- Entregas parciales.
- Requerimientos tecnicos y documentales.
- Condiciones de pago especiales.
- Posible retencion de garantia.

Riesgos:

- Cambios de obra.
- Medidas por etapas.
- Retrasos de terceros.
- Facturacion parcial.
- Presion fuerte sobre margen.

---

## 5. Ciclo comercial completo

### 5.1 Generacion del prospecto

Fuentes comunes:

- Referidos.
- Redes sociales.
- Pagina web.
- Showroom.
- Llamadas.
- Constructoras.
- Arquitectos.
- Disenadores.
- Distribuidores.
- Campanas comerciales.

Informacion inicial:

- Nombre.
- Telefono.
- Ciudad.
- Tipo de inmueble.
- Producto de interes.
- Cantidad aproximada.
- Urgencia.
- Presupuesto estimado.
- Canal de origen.

Buenas practicas:

- Registrar todo prospecto.
- Clasificar calidad del lead.
- Asignar responsable.
- Definir siguiente accion.

### 5.2 Calificacion

Antes de enviar un asesor o medidor, conviene validar:

- Zona de atencion.
- Tipo de producto.
- Presupuesto aproximado.
- Fecha requerida.
- Si el espacio esta listo para medir.
- Si es cliente final, arquitecto, constructor o intermediario.

Mejora recomendada:

- Usar estados de lead: nuevo, contactado, calificado, descartado, convertido.

### 5.3 Visita comercial

Puede ser presencial, virtual o en showroom.

Objetivo:

- Entender necesidad.
- Mostrar alternativas.
- Guiar decision de producto.
- Levantar informacion preliminar.
- Preparar visita tecnica o cotizacion preliminar.

Riesgos:

- Vender producto no apto para el espacio.
- Prometer colores o materiales sin disponibilidad.
- No registrar expectativas del cliente.

### 5.4 Visita tecnica y medidas

Es uno de los puntos mas criticos del negocio.

Debe registrar:

- Ambiente.
- Ventana o vano.
- Ancho.
- Alto.
- Profundidad.
- Tipo de instalacion.
- Lado de mando.
- Altura de instalacion.
- Obstrucciones.
- Fotos.
- Observaciones.
- Estado de obra.

Excepciones comunes:

- El espacio no esta terminado.
- Hay muebles u objetos que impiden medir.
- La ventana esta descuadrada.
- El cliente cambia el tipo de instalacion.
- No hay energia para motor.
- Hay humedad, cielorraso falso o superficie fragil.
- El cliente no esta presente.

Mejora recomendada:

- Definir medidas preliminares y medidas aprobadas.
- No enviar a produccion sin medidas aprobadas.

### 5.5 Configuracion de producto

El producto a medida se configura segun:

- Tipo de persiana o cortina.
- Coleccion.
- Material.
- Color.
- Ancho.
- Alto.
- Mecanismo.
- Motor.
- Control.
- Cenefa.
- Accesorios.
- Tipo de instalacion.
- Nivel de opacidad.
- Ambiente.

Riesgos:

- Combinaciones no permitidas.
- Medidas fuera de rango.
- Accesorios incompatibles.
- Motor insuficiente para el peso.
- Color agotado.

Mejora recomendada:

- Usar reglas tecnicas para guiar al vendedor y evitar errores antes de cotizar.

### 5.6 Cotizacion

La cotizacion debe ser clara, presentable y versionada.

Debe incluir:

- Cliente.
- Proyecto.
- Productos.
- Ambientes.
- Medidas.
- Cantidades.
- Precio unitario.
- Descuentos.
- Impuestos.
- Instalacion.
- Transporte.
- Forma de pago.
- Tiempo estimado.
- Vigencia.
- Condiciones.
- Garantia.

Tipos:

- Cotizacion preliminar.
- Cotizacion final con medidas.
- Cotizacion revisada.
- Cotizacion aprobada.

Riesgos:

- Cotizar con medidas estimadas y producir con ellas por error.
- No congelar precios.
- No controlar vigencia.
- No registrar descuentos autorizados.

### 5.7 Negociacion

El cliente puede solicitar:

- Descuento.
- Cambio de producto.
- Cambio de material.
- Instalacion incluida.
- Menor tiempo de entrega.
- Pago por cuotas.
- Comparacion con otra oferta.

Buenas practicas:

- Registrar cada version.
- Controlar descuento maximo por rol.
- Medir margen antes de aprobar.
- Separar descuento comercial de ajuste tecnico.

### 5.8 Aprobacion

La venta se considera aprobada cuando:

- El cliente acepta la cotizacion.
- Se validan medidas definitivas.
- Se recibe anticipo requerido.
- Se aceptan condiciones comerciales.

En algunos negocios, la aprobacion puede requerir:

- Firma digital.
- Orden de compra.
- Comprobante de pago.
- Aprobacion interna de descuento.
- Aprobacion de gerencia.

### 5.9 Anticipo

El anticipo protege al fabricante o distribuidor antes de comprar materiales o producir.

Politicas comunes:

- 50% anticipo y 50% contra entrega.
- 60% anticipo, 40% antes de instalacion.
- Pago total para productos especiales.
- Credito para clientes corporativos aprobados.

Riesgos:

- Producir sin anticipo.
- No conciliar pago.
- Recibir anticipo parcial no autorizado.
- Cambiar precio despues del anticipo sin control.

---

## 6. Ciclo operativo

### 6.1 Orden de produccion

Se genera cuando la venta esta aprobada y cumple condiciones minimas.

Debe incluir:

- Proyecto.
- Cotizacion aprobada.
- Version de medidas.
- Productos.
- Materiales.
- Accesorios.
- Formula usada.
- Fecha prometida.
- Prioridad.
- Observaciones tecnicas.

No debe depender de informacion verbal.

### 6.2 Planeacion de produccion

El fabricante debe decidir:

- Que pedidos fabricar primero.
- Que materiales reservar.
- Que tareas asignar.
- Que fechas comprometer.
- Que pedidos agrupar por material o color.

Mejora recomendada:

- Crear estados de capacidad: normal, alta demanda, retraso, material agotado.

### 6.3 Compras e inventario

Puede ocurrir antes o despues de la aprobacion segun politica.

Procesos:

- Consulta de disponibilidad.
- Reserva de material.
- Orden de compra.
- Recepcion de material.
- Ajuste de inventario.
- Control de lotes.

Excepciones:

- Material agotado.
- Cambio de proveedor.
- Diferencia de color entre lotes.
- Incremento de costo.
- Material defectuoso.

### 6.4 Fabricacion

Etapas comunes:

- Corte.
- Preparacion.
- Ensamble.
- Motorizacion.
- Revision.
- Empaque.

Segun producto, pueden existir procesos especiales:

- Confeccion.
- Termosellado.
- Perforado.
- Programacion de motores.
- Pruebas electricas.

### 6.5 Control de calidad

Debe verificar:

- Medidas finales.
- Material correcto.
- Color correcto.
- Accesorios completos.
- Funcionamiento.
- Acabados.
- Empaque.
- Etiquetado por ambiente.

Excepciones:

- Producto fuera de medida.
- Tela marcada.
- Motor no funciona.
- Accesorio incorrecto.
- Falta de pieza.
- Reproceso parcial.

### 6.6 Despacho

Incluye:

- Preparar paquetes.
- Etiquetar.
- Coordinar transporte.
- Confirmar direccion.
- Confirmar responsable de recepcion.
- Registrar salida.

Riesgos:

- Enviar producto incompleto.
- Confundir proyectos.
- No proteger producto durante transporte.
- Llegar antes de que el cliente este listo.

### 6.7 Instalacion

Proceso:

- Programar fecha.
- Asignar instalador.
- Confirmar cliente.
- Entregar productos.
- Instalar.
- Probar funcionamiento.
- Limpiar zona.
- Tomar evidencia.
- Obtener aceptacion.

Excepciones:

- Cliente no esta.
- Obra no esta lista.
- Medidas no coinciden.
- Producto no cabe.
- Faltan accesorios.
- Hay dano en muro o techo.
- Cliente solicita cambio en sitio.
- Instalador detecta riesgo tecnico.

### 6.8 Cierre del proyecto

Un proyecto puede cerrarse cuando:

- Producto instalado.
- Cliente conforme.
- Factura emitida.
- Pago completo o plan aprobado.
- Garantia activa.
- Documentos entregados.

---

## 7. Ciclo financiero

### 7.1 Precio

El precio puede formarse con:

- Costo de material.
- Costo de accesorios.
- Costo de motor.
- Mano de obra.
- Desperdicio.
- Margen fabricante.
- Margen distribuidor.
- Transporte.
- Instalacion.
- Impuestos.
- Descuentos.
- Redondeos.

### 7.2 Facturacion

Modelos posibles:

- Factura fabricante al cliente final.
- Factura fabricante al distribuidor.
- Factura distribuidor al cliente final.
- Facturacion parcial por avance.
- Facturacion contra anticipo.

La plataforma debe reconocer que el emisor fiscal no siempre es el mismo actor que fabrica.

### 7.3 Pagos

Tipos:

- Anticipo.
- Abono parcial.
- Pago contra entrega.
- Pago contra instalacion.
- Credito empresarial.
- Retencion de garantia.

Excepciones:

- Pago no identificado.
- Pago menor al esperado.
- Pago con comision bancaria.
- Devolucion.
- Cambio de forma de pago.
- Cliente corporativo con orden de compra.

### 7.4 Comisiones

Las comisiones pueden depender de:

- Vendedor.
- Canal.
- Margen minimo.
- Recaudo efectivo.
- Estado instalado.
- Descuento aplicado.

Mejora recomendada:

- No liquidar comision solo por venta aprobada; considerar recaudo y margen.

---

## 8. Garantia y postventa

### 8.1 Garantia

La garantia puede cubrir:

- Material.
- Mecanismo.
- Motor.
- Instalacion.
- Mano de obra.

Puede variar por:

- Producto.
- Marca de motor.
- Uso residencial o comercial.
- Condiciones de instalacion.
- Pais o ciudad.

### 8.2 Reclamos

Motivos comunes:

- Producto no funciona.
- Motor desprogramado.
- Tela defectuosa.
- Medidas incorrectas.
- Color diferente al esperado.
- Instalacion deficiente.
- Ruido.
- Desgaste prematuro.

### 8.3 Evaluacion de responsabilidad

Un reclamo puede ser responsabilidad de:

- Fabricante.
- Distribuidor.
- Instalador.
- Cliente.
- Proveedor de material.
- Condiciones de obra.

Mejora recomendada:

- Clasificar causa raiz para evitar repetir errores.

---

## 9. Flujos principales

### 9.1 Flujo ideal de venta directa

```text
Prospecto
  -> Calificacion
  -> Visita comercial
  -> Visita tecnica
  -> Medidas aprobadas
  -> Cotizacion final
  -> Negociacion
  -> Aprobacion
  -> Anticipo
  -> Produccion
  -> Calidad
  -> Despacho
  -> Instalacion
  -> Pago final
  -> Garantia
  -> Cierre
```

### 9.2 Flujo ideal con distribuidor

```text
Cliente final contacta distribuidor
  -> Distribuidor califica
  -> Distribuidor mide o solicita medicion
  -> Distribuidor cotiza con catalogo del fabricante
  -> Cliente aprueba
  -> Distribuidor cobra anticipo
  -> Fabricante recibe orden aprobada
  -> Fabricante produce
  -> Fabricante despacha
  -> Distribuidor o fabricante instala
  -> Distribuidor cobra saldo
  -> Garantia queda registrada
```

### 9.3 Flujo de proyecto institucional

```text
Oportunidad institucional
  -> Especificacion tecnica
  -> Cotizacion preliminar
  -> Negociacion
  -> Orden de compra
  -> Medicion por zonas
  -> Produccion por fases
  -> Entregas parciales
  -> Facturacion por hitos
  -> Instalacion por etapas
  -> Acta de entrega
  -> Garantia
```

### 9.4 Flujo de garantia

```text
Solicitud del cliente
  -> Registro de caso
  -> Validacion de garantia
  -> Diagnostico
  -> Clasificacion de responsabilidad
  -> Servicio o reposicion
  -> Evidencia
  -> Cierre del caso
```

---

## 10. Excepciones del negocio

### 10.1 Excepciones comerciales

- Cliente pide descuento mayor al permitido.
- Cotizacion vencida.
- Cliente cambia producto despues de aprobar.
- Cliente aprueba parcialmente.
- Cliente solicita entrega urgente.
- Cliente compra por etapas.
- Vendedor promete fecha no validada.
- Distribuidor cambia precio final sin autorizacion.

### 10.2 Excepciones tecnicas

- Medidas fuera de rango.
- Producto incompatible con el espacio.
- Motor insuficiente.
- Material no apto para humedad o exterior.
- Instalacion requiere soporte adicional.
- Obra no terminada.
- Color o tela no disponible.

### 10.3 Excepciones operativas

- Falta material.
- Produccion retrasada.
- Error de corte.
- Producto defectuoso.
- Orden incompleta.
- Despacho equivocado.
- Instalador no disponible.
- Cliente no recibe.

### 10.4 Excepciones financieras

- Anticipo no pagado.
- Pago no conciliado.
- Cliente pide credito.
- Factura debe emitirse a tercero.
- Cambio de datos fiscales.
- Retencion o impuesto especial.
- Devolucion parcial.

### 10.5 Excepciones de garantia

- Garantia vencida.
- Dano por mal uso.
- Dano por humedad o obra.
- Instalacion modificada por terceros.
- Motor sin garantia del proveedor.
- Cliente no tiene factura o soporte.

---

## 11. Informacion critica que debe capturarse

### 11.1 Del cliente

- Nombre o razon social.
- Documento fiscal.
- Contactos.
- Direcciones.
- Tipo de cliente.
- Canal de origen.
- Preferencias.
- Historial.

### 11.2 Del proyecto

- Nombre del proyecto.
- Ubicacion.
- Responsable comercial.
- Estado.
- Fechas clave.
- Canal de venta.
- Organizacion comercial.
- Observaciones.

### 11.3 De cada ambiente

- Nombre del ambiente.
- Ventana o vano.
- Medidas.
- Fotos.
- Producto seleccionado.
- Color.
- Tipo de instalacion.
- Observaciones tecnicas.

### 11.4 De la cotizacion

- Version.
- Vigencia.
- Lista de precios.
- Descuentos.
- Impuestos.
- Condiciones de pago.
- Tiempo de entrega.
- Terminos.
- Estado de aprobacion.

### 11.5 De produccion

- Orden.
- Materiales.
- Formula.
- Fecha prometida.
- Estado.
- Responsable.
- Incidencias.
- Control de calidad.

### 11.6 De instalacion

- Agenda.
- Instalador.
- Direccion.
- Contacto en sitio.
- Evidencias.
- Acta.
- Novedades.

---

## 12. Indicadores de gestion

### 12.1 Comerciales

- Leads generados.
- Tasa de conversion.
- Tiempo promedio de cierre.
- Valor cotizado.
- Valor vendido.
- Descuento promedio.
- Margen por vendedor.
- Ventas por distribuidor.
- Ventas por producto.

### 12.2 Operativos

- Tiempo de produccion.
- Pedidos atrasados.
- Errores de medida.
- Reprocesos.
- Faltantes de material.
- Cumplimiento de instalacion.
- Garantias por producto.

### 12.3 Financieros

- Anticipos recibidos.
- Saldos pendientes.
- Cartera vencida.
- Margen bruto.
- Rentabilidad por canal.
- Rentabilidad por producto.
- Comisiones.

### 12.4 Experiencia del cliente

- Tiempo total del proyecto.
- Instalaciones exitosas al primer intento.
- Reclamos.
- Satisfaccion.
- Recompras.
- Referidos.

---

## 13. Politicas comerciales recomendadas

### 13.1 Vigencia de cotizaciones

Toda cotizacion debe tener fecha de vencimiento. Los precios de materiales y motores pueden cambiar, por lo que no conviene dejar ofertas indefinidas.

Recomendacion:

- Vigencia estandar de 8 a 15 dias.
- Recalculo obligatorio al vencer.

### 13.2 Anticipo minimo

No se debe liberar produccion sin anticipo, salvo clientes corporativos con credito aprobado.

Recomendacion:

- Definir anticipo minimo por tipo de producto y canal.

### 13.3 Descuentos

Los descuentos deben controlarse por rol y margen.

Recomendacion:

- Vendedor: descuento limitado.
- Gerente: descuento mayor.
- Gerencia: excepciones por debajo de margen minimo.

### 13.4 Cambios despues de aprobacion

Todo cambio posterior a aprobacion debe generar version o ajuste.

Recomendacion:

- Cambio antes de produccion: recalcular.
- Cambio durante produccion: evaluar costo.
- Cambio despues de instalacion: tratar como adicional o garantia segun causa.

### 13.5 Medidas aprobadas

Ninguna orden debe producirse con medidas preliminares salvo autorizacion explicita.

Recomendacion:

- Separar medida estimada, medida tomada y medida aprobada.

---

## 14. Mejoras comerciales propuestas

### 14.1 Paquetes comerciales

Crear paquetes para acelerar decisiones:

- Basico.
- Confort.
- Premium.
- Motorizado.
- Proyecto completo.

Beneficio:

- Reduce complejidad para el cliente.
- Aumenta ticket promedio.
- Facilita venta consultiva.

### 14.2 Venta cruzada

Sugerir productos complementarios:

- Motores.
- Controles.
- Automatizacion.
- Blackout.
- Sheer elegance.
- Toldos.
- Mosquiteros.
- Mantenimiento.

Beneficio:

- Mayor valor por proyecto.

### 14.3 Seguimiento comercial estructurado

Definir tareas automaticas:

- Llamar despues de enviar cotizacion.
- Recordar vencimiento.
- Reactivar cotizaciones perdidas.
- Pedir referido al cierre.

Beneficio:

- Mejora conversion sin depender solo de memoria del vendedor.

### 14.4 Segmentacion de clientes

Clasificar clientes:

- Residencial.
- Corporativo.
- Arquitecto.
- Constructor.
- Hotel.
- Distribuidor.
- Alto potencial.

Beneficio:

- Permite precios, mensajes y seguimiento diferenciados.

### 14.5 Control de margen antes del descuento

El vendedor deberia ver una alerta comercial si el descuento afecta rentabilidad.

Beneficio:

- Evita vender mucho con poco margen.

### 14.6 Portal para distribuidores

Permitir que distribuidores consulten:

- Catalogo disponible.
- Estado de ordenes.
- Fechas estimadas.
- Documentos.
- Garantias.

Beneficio:

- Reduce llamadas y mejora confianza.

### 14.7 Biblioteca comercial

Centralizar:

- Fichas tecnicas.
- Fotos.
- Videos.
- Argumentos de venta.
- Condiciones de garantia.
- Comparativos de productos.

Beneficio:

- Mejora calidad de asesoria y consistencia de marca.

### 14.8 Programa de niveles para distribuidores

Crear categorias:

- Bronce.
- Plata.
- Oro.
- Platino.

Criterios:

- Volumen de compra.
- Puntualidad de pago.
- Calidad de medidas.
- Tasa de reclamos.
- Cumplimiento de politicas.

Beneficio:

- Incentiva buen comportamiento comercial y operativo.

### 14.9 Preventa tecnica

Para proyectos grandes, separar asesoria comercial de validacion tecnica.

Beneficio:

- Reduce errores costosos y mejora credibilidad.

### 14.10 Postventa proactiva

Contactar al cliente despues de la instalacion:

- Confirmar satisfaccion.
- Explicar cuidado.
- Ofrecer mantenimiento.
- Solicitar referido.

Beneficio:

- Aumenta recompra y reputacion.

---

## 15. Riesgos del negocio

### 15.1 Riesgo de medidas

Un error pequeno puede generar reproceso completo.

Mitigacion:

- Protocolos de medicion.
- Evidencia fotografica.
- Validacion antes de producir.

### 15.2 Riesgo de promesa de entrega

Prometer fechas sin validar capacidad genera reclamos.

Mitigacion:

- Fechas estimadas segun carga real y disponibilidad.

### 15.3 Riesgo de margen

Muchos descuentos pueden ocultar ventas no rentables.

Mitigacion:

- Margen minimo por producto y autorizaciones.

### 15.4 Riesgo de canal

Venta directa del fabricante puede generar conflicto con distribuidores.

Mitigacion:

- Politicas claras de territorio, precios y clientes protegidos.

### 15.5 Riesgo de garantia

Sin evidencias, es dificil determinar responsabilidad.

Mitigacion:

- Fotos, actas, causa raiz y trazabilidad por lote/material.

---

## 16. Reglas de negocio clave

1. Un proyecto puede tener varias cotizaciones, pero solo una cotizacion aprobada activa para produccion.
2. Un distribuidor puede definir su precio final, pero no modificar el costo del fabricante.
3. Un producto debe cotizarse solo si esta disponible para el canal correspondiente.
4. Una orden de produccion debe nacer de una aprobacion comercial valida.
5. Una medida preliminar no debe liberar produccion sin autorizacion.
6. Una cotizacion vencida debe recalcularse antes de aprobar.
7. Un descuento fuera de politica debe aprobarse.
8. Un cambio posterior a aprobacion debe quedar registrado.
9. Una instalacion debe cerrarse con evidencia.
10. Una garantia debe asociarse al proyecto, producto instalado y condiciones aplicables.

---

## 17. Conclusion

El negocio de persianas y cortinas a medida requiere controlar una cadena completa donde venta, medicion, cotizacion, fabricacion, instalacion, facturacion y garantia estan conectadas.

La plataforma debe ayudar a vender mas, pero tambien debe evitar errores caros: medidas incorrectas, productos mal configurados, descuentos sin control, materiales agotados, produccion sin anticipo, entregas incumplidas e instalaciones fallidas.

El valor real del sistema estara en convertir conocimiento operativo disperso en procesos claros, medibles y repetibles para fabricantes y distribuidores.
