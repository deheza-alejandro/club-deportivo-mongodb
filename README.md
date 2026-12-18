<div align="center"> <!-- rumdl-disable-line first-line-heading -->

# sports-club-mongodb

Migración de un modelo relacional a MongoDB documental,
resuelta con una única colección y Aggregation Framework.

<img src="https://img.shields.io/badge/MongoDB-%2347A248.svg?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">

[Modelo de datos](#modelo-de-datos) • [Consultas realizadas](#consultas)

</div>

## Resumen

El proyecto resuelve la migración de un club deportivo desde un esquema
relacional hacia una base documental. En lugar de mantener cuatro tablas,
toda la información se almacena en la colección `socios`:

- Cada socio es un documento con sus datos personales, los deportes que
  practica y sus cuotas embebidas.
- Las cuotas impagas se representan omitiendo `fecha_pago`; no se almacena
  un valor `NULL`.
- Los deportes se representan con un array de nombres dentro del
  documento del socio.
- El script incluye la carga inicial, **19 operaciones CRUD** y **7
  agregaciones**.
- Las operaciones forman una secuencia: varias modificaciones se utilizan
  después para resolver los puntos siguientes y las agregaciones finales.

## Modelo de datos

### Esquema de origen

El modelo relacional está compuesto por `socios`, `cuotas`, `deportes` y
`rel_socio_deporte`. Contiene cinco socios de ejemplo y doce cuotas.

<img src="images/der-1.png" alt="Esquema relacional original con las tablas socios, cuotas, deportes y rel_socio_deporte" width="55%">

*Figura 1. Esquema relacional de origen.*

### Modelo documental

Teniendo en cuenta las consultas a realizar, se optó por una única colección
`socios`. Así se evita el uso de `$lookup`: las cuotas y los deportes se
embeben dentro del documento del socio y toda su información puede
recuperarse en una sola consulta.

```mermaid
flowchart TD
    subgraph Socios [Colección: socios]
        direction LR

        DatosSocio["`**nro_socio:** Int
        **nombre:** String
        **apellido:** String
        **dni:** Int
        **direccion:** String
        **deportes:** Array [String]`"]

        DatosSocio ~~~ Cuotas

        subgraph Cuotas [cuotas: Array Embebido]
            direction TB
            DatosCuotas["`**nro_cuota:** Int
            **fecha_emision:** Date
            **fecha_vencimiento:** Date
            **importe:** Number
            **fecha_pago:** Date *(Opcional)*`"]
        end
    end

    style Socios fill:#e8f5e9,stroke:#00684a,stroke-width:2px,color:#000
    style DatosSocio fill:#ffffff,stroke:#a5d6a7,color:#000
    style Cuotas fill:#f1f8e9,stroke:#a5d6a7,stroke-width:1px,color:#000
    style DatosCuotas fill:#ffffff,stroke:#c8e6c9,color:#000
```

La principal contrapartida es que el nombre de cada deporte se repite en los
documentos de los socios, sin un catálogo separado que garantice su
consistencia. A cambio, las lecturas por socio y las actualizaciones de sus
cuotas o deportes se concentran en un único documento.

Un documento de socio, recortado, tiene la siguiente forma:

```json
{
  "nro_socio": 112323,
  "nombre": "Juan Cruz",
  "apellido": "Biroccio",
  "dni": 27787688,
  "direccion": "Pje Bollini 778 - CABA",
  "deportes": ["RUGBY"],
  "cuotas": [
    {
      "nro_cuota": 1,
      "fecha_emision": "2014-01-01T00:00:00Z",
      "fecha_vencimiento": "2014-01-10T00:00:00Z",
      "importe": 325,
      "fecha_pago": "2014-01-07T00:00:00Z"
    }
  ]
}
```

## Consultas

La implementación incluye:

- lecturas, proyecciones, filtros por campos embebidos, fechas y expresiones
  regulares;
- ordenamiento, paginación y conversión de resultados a arrays;
- actualizaciones con `$set`, `$push`, `$pull` y `$each`;
- agregaciones con `$project`, `$match`, `$unwind`, `$group`, `$sort` y
  `$limit` para calcular ingresos y cantidades por deporte y por socio.

Una agregación representativa es el cálculo del total de ingresos obtenidos
por cada deporte:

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

El detalle de las 19 operaciones CRUD y las 7 agregaciones (enunciado,
código y captura de ejecución) está en
[Consultas realizadas](docs/consultas.md). Todas pueden ejecutarse desde
[`consultas.mongodb.js`](consultas.mongodb.js).

## Stack tecnológico

| Área | Herramientas |
| --- | --- |
| Base de datos | MongoDB 7.0.14 |
| Shell | mongosh 2.3.1 |

## Cómo ejecutarlo

1. Iniciar un servidor MongoDB local.
2. Conectarse con un shell compatible. El script selecciona la base `db1`
   al inicio.
3. Partir de `db1` vacía o sin datos de una ejecución anterior. El archivo
   incluye los inserts iniciales y, si se lo vuelve a ejecutar sobre la
   misma base, duplicará documentos y cuotas.
4. Ejecutar el archivo completo, en orden, por ejemplo con
   `load("consultas.mongodb.js")`.
5. No ejecutar las consultas de forma aislada ni fuera de orden: las
   agregaciones del final dependen de las modificaciones realizadas en los
   puntos 12 y 15 a 19 del CRUD.
