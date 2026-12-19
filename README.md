# Café Origen: motor analítico de ventas

Proyecto en Node.js que procesa los registros de ventas de Café Origen y genera un informe de negocio en la consola. Los datos originales se conservan en `src/datos.js`; las decisiones de análisis y depuración están en [`bitacora.md`](./bitacora.md).

## Cómo ejecutarlo

Se requiere Node.js. Desde la carpeta del proyecto, ejecutar:

```bash
node src/reporte.js
```

Para comprobar las correcciones de agrupación por ciudad y el resumen de días sin ventas:

```bash
node src/verificar.js
```

Para comparar el crecimiento de las operaciones con historiales generados:

```bash
node src/medir.js
```

## Qué preguntas responde

- ¿Cuánto se vendió y cuántas unidades salieron?
- ¿Cuál fue la venta más grande y cuál fue el ticket promedio?
- ¿Cuánto se vendió en cada ciudad y cuántas unidades se vendieron por producto?
- ¿Cuáles fueron los tres productos con mayor valor vendido?
- ¿Qué resumen corresponde a un día con ventas o a uno sin ventas?
- ¿Cómo crece el trabajo de las funciones cuando aumenta el número de ventas?
