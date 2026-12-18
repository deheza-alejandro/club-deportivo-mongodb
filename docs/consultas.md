# Consultas realizadas

Detalle de las operaciones y agregaciones resueltas sobre la colección
`socios`. El código corresponde a
[`consultas.mongodb.js`](../consultas.mongodb.js); las capturas muestran el
resultado de ejecutar cada consulta.

El script debe ejecutarse completo y en orden, como se indica en
[Cómo ejecutarlo](../README.md#cómo-ejecutarlo), porque varias consultas
modifican los documentos que utilizan las siguientes.

## Datos iniciales

El ejemplo contiene cinco socios, doce cuotas y las relaciones entre socios
y deportes del modelo relacional original.

<img src="../images/data.png" alt="Tablas relacionales de origen con los datos de socios, deportes y cuotas" width="90%">

## CRUD

### 1. Obtener todos los documentos

Obtener todos los documentos de la colección que contiene a los socios.

```js
db.socios.find()
```

<img src="../images/crud-1.png" alt="Resultado con todos los documentos de la colección socios" width="80%">

### 2. Obtener todos los documentos de forma organizada

Presentar todos los documentos con formato legible (`pretty`).

```js
db.socios.find().pretty()
```

<img src="../images/crud-2.png" alt="Resultado de los documentos con formato pretty" width="80%">

### 3. Obtener los primeros tres documentos como array

```js
db.socios.find().limit(3).toArray()
```

<img src="../images/crud-3.png" alt="Array con los primeros tres documentos" width="80%">

### 4. Obtener los socios que practican rugby

Obtener apellido y nombre de los socios que practican `RUGBY`.

```js
db.socios.find(
  { deportes: 'RUGBY' },
  { _id: 0, apellido: 1, nombre: 1 }
)
```

<img src="../images/crud-4.png" alt="Apellidos y nombres de socios que practican rugby" width="80%">

### 5. Obtener en un array los próximos 5 documentos, a partir del documento 5

```js
db.socios.find().limit(5).skip(5).toArray()
```

<img src="../images/crud-5.png" alt="Array con los documentos siguientes al quinto" width="80%">

### 6. Obtener documentos por vencimiento de cuota

Obtener todos los documentos y atributos cuyas cuotas vencen el 10/02/2014.

```js
db.socios.find({
  "cuotas.fecha_vencimiento": ISODate('2014-02-10 00:00:00Z')
})
```

<img src="../images/crud-6.png" alt="Documentos con cuotas cuyo vencimiento es el 10 de febrero de 2014" width="80%">

### 7. Obtener datos seleccionados por vencimiento de cuota

Obtener número de socio, nombre, apellido, DNI y deportes de los documentos
con cuotas cuyo vencimiento es el 10/02/2014.

```js
db.socios.find(
  { "cuotas.fecha_vencimiento": ISODate('2014-02-10 00:00:00Z') },
  { _id: 0, nro_socio: 1, nombre: 1, apellido: 1, dni: 1, deportes: 1 }
)
```

<img src="../images/crud-7.png" alt="Datos seleccionados de socios con cuotas vencidas el 10 de febrero de 2014" width="80%">

### 8. Obtener socios cuyo apellido comienza con «B»

```js
db.socios.find({ apellido: /^B/ })
```

<img src="../images/crud-8.png" alt="Documentos de socios cuyo apellido comienza con B" width="80%">

### 9. Obtener socios por número y fecha de emisión

Obtener, con formato organizado, los documentos cuyo número de socio es
mayor que 3 y que tienen una cuota emitida desde el 01/01/2014.

```js
db.socios.find({
  nro_socio: { $gt: 3 },
  "cuotas.fecha_emision": { $gte: ISODate('2014-01-01 00:00:00Z') }
}).pretty()
```

<img src="../images/crud-9.png" alt="Documentos que cumplen el filtro por número de socio y fecha de emisión" width="80%">

### 10. Obtener apellido, nombre y DNI

Aplicar el filtro anterior y proyectar únicamente apellido, nombre y DNI.

```js
db.socios.find(
  {
    nro_socio: { $gt: 3 },
    "cuotas.fecha_emision": { $gte: ISODate('2014-01-01 00:00:00Z') }
  },
  { _id: 0, apellido: 1, nombre: 1, dni: 1 }
).pretty()
```

<img src="../images/crud-10.png" alt="Apellido, nombre y DNI de los documentos filtrados" width="80%">

### 11. Contar documentos que cumplen el filtro anterior

```js
db.socios.find({
  nro_socio: { $gt: 3 },
  "cuotas.fecha_emision": { $gte: ISODate('2014-01-01 00:00:00Z') }
}).count()
```

<img src="../images/crud-11.png" alt="Cantidad de documentos que cumplen el filtro" width="80%">

### 12. Agregar el atributo `codigoInterno`

Actualizar los documentos que cumplen la condición del punto 9 e incorporar
`codigoInterno` con valor `1001`.

```js
db.socios.updateMany(
  {
    nro_socio: { $gt: 3 },
    "cuotas.fecha_emision": { $gte: ISODate('2014-01-01 00:00:00Z') }
  },
  { $set: { codigoInterno: 1001 } }
)
```

<img src="../images/crud-12.png" alt="Actualización con el atributo codigoInterno" width="80%">

### 13. Obtener documentos con `codigoInterno`

Listar, con formato organizado, los documentos que poseen el atributo
`codigoInterno`.

```js
db.socios.find({ codigoInterno: { $exists: true } }).pretty()
```

<img src="../images/crud-13.png" alt="Documentos que poseen el atributo codigoInterno" width="80%">

### 14. Ordenar documentos con `codigoInterno`

Ordenar el resultado anterior de forma descendente por apellido y nombre.

```js
db.socios.find({ codigoInterno: { $exists: true } })
  .sort({ apellido: -1, nombre: -1 })
  .pretty()
```

<img src="../images/crud-14.png" alt="Documentos con codigoInterno ordenados por apellido y nombre" width="80%">

### 15. Agregar una cuota a cada socio

Agregar la siguiente cuota a todos los documentos:

| Nro. de cuota | Fecha de emisión | Fecha de vencimiento | Importe |
| ---: | --- | --- | ---: |
| 10 | 01/09/2014 | 10/09/2014 | 410 |

```js
db.socios.updateMany({}, {
  $push: {
    cuotas: {
      nro_cuota: 10,
      fecha_emision: ISODate('2014-09-01 00:00:00Z'),
      fecha_vencimiento: ISODate('2014-09-10 00:00:00Z'),
      importe: 410
    }
  }
})
```

<img src="../images/crud-15.png" alt="Resultado de agregar la cuota 10 a cada socio" width="80%">

### 16. Insertar un socio nuevo

Insertar a Emiliano Valotta, número de socio 155155, DNI 28333333, dirección
Conde 454, CABA. Practica rugby y golf, y la cuota 10 incluye la fecha de
pago 03/09/2014.

```js
db.socios.insert({
  nro_socio: 155155,
  nombre: "Emiliano",
  apellido: "Valotta",
  dni: 28333333,
  direccion: "Conde 454 CABA",
  deportes: ["RUGBY", "GOLF"],
  cuotas: [
    {
      nro_cuota: 10,
      fecha_emision: ISODate('2014-09-01 00:00:00Z'),
      fecha_vencimiento: ISODate('2014-09-10 00:00:00Z'),
      importe: 410,
      fecha_pago: ISODate('2014-09-03 00:00:00Z')
    }
  ]
})
```

<img src="../images/crud-16.png" alt="Inserción del nuevo socio Emiliano Valotta" width="80%">

### 17. Eliminar un deporte de un socio

Eliminar `RUGBY` del socio con apellido `Valotta`.

```js
db.socios.update(
  { apellido: "Valotta" },
  { $pull: { deportes: "RUGBY" } }
)
```

<img src="../images/crud-17.png" alt="Eliminación de rugby del socio Valotta" width="80%">

### 18. Agregar golf a dos socios

Agregar `GOLF` a los socios con número 112323 y 114536.

```js
db.socios.updateMany(
  { $or: [{ nro_socio: 112323 }, { nro_socio: 114536 }] },
  { $push: { deportes: "GOLF" } }
)
```

<img src="../images/crud-18.png" alt="Suma de golf a los socios indicados" width="80%">

### 19. Agregar golf y tenis a un socio

Agregar `GOLF` y `TENNIS` a la socia con apellido `Malvasi`.

```js
db.socios.updateMany(
  { apellido: "Malvasi" },
  { $push: { deportes: { $each: ["GOLF", "TENNIS"] } } }
)
```

<img src="../images/crud-19.png" alt="Suma de golf y tenis a la socia Malvasi" width="80%">

## Aggregation Framework

> [!NOTE]
> cuando se pide basarse en el punto anterior, se utiliza la misma sentencia y se
> continúan agregando etapas para resolver el nuevo punto.

### 1. Total de ingresos por deporte

```js
db.socios.aggregate([
  { $project: { deportes: 1, "cuotas.importe": 1, _id: 0 } },
  { $unwind: "$deportes" },
  { $unwind: "$cuotas" },
  {
    $group: {
      _id: "$deportes",
      ingresos: { $sum: "$cuotas.importe" }
    }
  }
])
```

<img src="../images/aggregation-1.png" alt="Total de ingresos agrupados por deporte" width="80%">

### 2. Deporte con mayor ingreso

Basado en el punto 1, mostrar solamente el deporte con mayor ingreso.

```js
db.socios.aggregate([
  { $project: { deportes: 1, "cuotas.importe": 1, _id: 0 } },
  { $unwind: "$deportes" },
  { $unwind: "$cuotas" },
  {
    $group: {
      _id: "$deportes",
      ingresos: { $sum: "$cuotas.importe" }
    }
  },
  { $sort: { ingresos: -1 } },
  { $limit: 1 }
])
```

<img src="../images/aggregation-2.png" alt="Deporte con el mayor ingreso" width="80%">

### 3. Deportes con ingresos superiores a un valor

Basado en el punto 1, mostrar los deportes con ingresos superiores a 1000.

```js
db.socios.aggregate([
  { $project: { deportes: 1, "cuotas.importe": 1, _id: 0 } },
  { $unwind: "$deportes" },
  { $unwind: "$cuotas" },
  {
    $group: {
      _id: "$deportes",
      ingresos: { $sum: "$cuotas.importe" }
    }
  },
  { $match: { ingresos: { $gt: 1000 } } }
])
```

<img src="../images/aggregation-3.png" alt="Deportes cuyos ingresos superan el valor indicado" width="80%">

### 4. Cantidad de deportes por socio

Obtener número de socio, apellido, nombre y cantidad de deportes practicados,
ordenado por apellido.

```js
db.socios.aggregate([
  { $project: { nro_socio: 1, nombre: 1, apellido: 1, deportes: 1, _id: 0 } },
  { $unwind: "$deportes" },
  {
    $group: {
      _id: {
        nro_socio: "$nro_socio",
        apellido: "$apellido",
        nombre: "$nombre"
      },
      cantidad_deportes_que_practica: { $sum: 1 }
    }
  },
  { $sort: { "_id.apellido": 1 } }
])
```

> [!NOTE]
> Alternativamente, la cantidad puede obtenerse directamente con `$size`
> sobre el array `deportes`, sin `$unwind` ni `$group`.

<img src="../images/aggregation-4.png" alt="Cantidad de deportes por socio ordenada por apellido" width="80%">

### 5. Cantidad de deportes de socios seleccionados

Basado en el punto 4, informar solamente los socios cuyo número es mayor o
igual a 120000.

```js
db.socios.aggregate([
  { $project: { nro_socio: 1, nombre: 1, apellido: 1, deportes: 1, _id: 0 } },
  { $match: { nro_socio: { $gte: 120000 } } },
  { $unwind: "$deportes" },
  {
    $group: {
      _id: {
        nro_socio: "$nro_socio",
        apellido: "$apellido",
        nombre: "$nombre"
      },
      cantidad_deportes_que_practica: { $sum: 1 }
    }
  },
  { $sort: { "_id.apellido": 1 } }
])
```

<img src="../images/aggregation-5.png" alt="Cantidad de deportes de socios con número mayor o igual a 120000" width="80%">

### 6. Cantidad de socios seleccionados

Basado en el punto 5, informar solamente la cantidad de socios que cumplen
la condición.

```js
db.socios.aggregate([
  { $project: { nro_socio: 1, deportes: 1, _id: 0 } },
  { $match: { nro_socio: { $gte: 120000 } } },
  { $unwind: "$deportes" },
  {
    $group: {
      _id: "$nro_socio",
      cantidad_deportes_que_practica: { $sum: 1 }
    }
  },
  {
    $group: {
      _id: null,
      cantidad_socios: { $sum: 1 }
    }
  }
])
```

<img src="../images/aggregation-6.png" alt="Cantidad total de socios que cumplen la condición" width="80%">

### 7. Cantidad de socios por deporte

Obtener deporte y cantidad de socios que lo practican, ordenado de forma
descendente por cantidad de socios.

```js
db.socios.aggregate([
  { $project: { deportes: 1, nro_socio: 1, _id: 0 } },
  { $unwind: "$deportes" },
  {
    $group: {
      _id: "$deportes",
      cant_socios: { $sum: 1 }
    }
  },
  { $sort: { cant_socios: -1 } }
])
```

<img src="../images/aggregation-7.png" alt="Cantidad de socios agrupada por deporte" width="80%">
