# Café Origen: analítica de ventas

Proyecto inicial en Node.js para explorar y analizar 12 registros de ventas. Los datos se conservan tal como fueron recibidos; las decisiones sobre casos borde están documentadas en [`bitacora.md`](./bitacora.md).

## Estructura

- `src/datos.js`: arreglo de ventas exportado con CommonJS.
- `src/explorar.js`: muestra el tamaño, registros seleccionados y la tabla completa.
- `src/analitica.js`: funciones para calcular el valor de una venta y el total vendido.
- `bitacora.md`: diccionario de datos y decisiones de calidad.

## Ejecución

Requiere Node.js. Desde la raíz del proyecto:

```bash
node src/explorar.js
```
