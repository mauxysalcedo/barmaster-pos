# BarMaster POS

Aplicación local para pedidos, inventario y caja de un bar. Los datos permanecen en el navegador de este computador.

## Abrir en Windows

1. Instala Node.js LTS (20.19 o superior) desde https://nodejs.org/ si hace falta.
2. Haz doble clic en `INICIAR_BarMaster.bat`.
3. La primera vez descarga dependencias; se necesita internet. Luego abre BarMaster en el navegador.
4. Mantén abierta la ventana de terminal mientras trabajas. Para apagarlo, ciérrala.

Si ya habías probado la versión anterior y aparecen bebidas/ventas ficticias, descarga **Respaldo** primero si necesitas conservar algo. Luego pulsa **Empezar en blanco** y confirma. En instalaciones nuevas la app comienza vacía.

## Primer uso real

1. En Inventario, registra cada producto, costo, precio y existencias reales.
2. En Cuadre de Caja, establece el efectivo inicial del turno.
3. En Mesas y Barra, crea cuentas y agrega productos; al cobrar, se descuenta el inventario.
4. Registra gastos. Al final del turno, revisa el reporte e inicia el siguiente. Los cierres quedan archivados en este computador.
5. Descarga **Respaldo** a diario y guarda el archivo en otra ubicación. **Importar** restaura un respaldo; al importarlo reemplaza los datos visibles.

## Pasarlo a otra persona

Comparte `BarMasterPOS_local.zip`. En el otro computador: instalar Node.js LTS, extraer el ZIP, abrir la carpeta y hacer doble clic en `INICIAR_BarMaster.bat`. Se requiere internet solo para la primera instalación de dependencias. Cada computador tendrá sus propios datos; para transferirlos, exporta el respaldo en uno e impórtalo en el otro.

## Límites

- No hay usuarios, base de datos remota, sincronización ni respaldo automático.
- Los cierres guardan ventas por total, hora, puesto y método de pago, pero no el detalle de productos por venta.
- Es control operativo básico, no contabilidad/facturación fiscal ni conexión real a medios de pago.
