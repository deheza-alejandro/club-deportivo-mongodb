# 🎾 Club deportivo: Modelado orientado a documentos (NoSQL)

<div align="center">
  <img src="https://img.shields.io/badge/MongoDB-%2347A248.svg?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
</div>

Migración de un modelo relacional de club deportivo a MongoDB documental, con CRUD y Aggregation Framework.

<br>

👋 Dado el siguiente esquema de datos implementado en un RDBMS:

<img src="images/der-1.png" alt="der-1" width="50%">

Con los siguientes datos de ejemplo:

![image-1](images/data.png)

## Se pide:
- Crear un modelo de datos para MongoDB. Ver sección `Modelado (Enunciado detallado + Resolución)`.
- Insertar los datos de ejemplo y realizar las consultas que se piden. Ver sección `CRUD (Enunciado detallado + Resolución)`.
- Utilizar Aggregation Framework de MongoDB para hacer las consultas que se piden. Ver sección `Aggregation Framework (Enunciado detallado + Resolución)`.

<br>

## Modelado (Enunciado detallado + Resolución)

Modelizar en MongoDB (BD Documental) las colecciones necesarias para contener la siguiente información:

- Nro. de Socio, nombre, apellido y dni de los socios, con toda la información de sus cuotas pagas e impagas y los deportes que practica.

### Resolución
Teniendo en cuenta las consultas que se van a realizar despues, opté por almacenar los datos de los socios en una única colección, ya que se evita el uso de `$lookup`. Al embeber las cuotas y los deportes dentro del documento del socio, es posible recuperar toda la informacion de un socio en una sola consulta.

```mermaid
flowchart TD
    %%:
    subgraph Socios [Colección: socios]
        direction LR
        
        %%:
        DatosSocio["`**nro_socio:** Int
        **nombre:** String
        **apellido:** String
        **dni:** Int
        **direccion:** String
        **deportes:** Array [String]`"]
        
        DatosSocio ~~~ Cuotas

        %%:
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

<br>

## CRUD (Enunciado detallado + Resolución)

Luego de insertar los datos del ejemplo en la/las colecciones definidas, realizar las siguientes operaciones:

1. Obtener todos los documentos de la colección que contenga a los socios.

    ![crud-1](images/crud-1.png)

2. Obtener todos los documentos de forma organizada (pretty).

    ![crud-2](images/crud-2.png)

3. Obtener un array con los primeros 3 documentos de una colección.

    ![crud-3](images/crud-3.png)

4. Obtener todos los apellidos y nombres de los socios que practican RUGBY.

    ![crud-4](images/crud-4.png)

5. Obtener los documentos en un array los próximos 5 documentos, a partir del documento 5.

    ![crud-5](images/crud-5.png)

6. Obtener todos los documentos con todos sus atributos donde en las cuotas su vencimiento sea “10/02/2014”.

    <img src="images/crud-6.png" alt="crud-6" width="80%">

7. Obtener el nro de socio, nombre, apellido, dni y deportes de todos los documentos con todos sus atributos donde las cuotas cuyo vencimiento sea “10/02/2014”.

    > db.socios.find({ "cuotas.fecha_vencimiento": ISODate('2014-02-10 00:00:00Z') }, { _id: 0, nro_socio: 1, nombre: 1, apellido: 1, dni: 1, deportes: 1 })

    ![crud-7](images/crud-7.png)

8. Obtener los documentos de la colección que contenga los socios cuyo apellido comienza con ‘B’.

    <img src="images/crud-8.png" alt="crud-8" width="60%">

9. Obtener los datos en formato organizado (pretty) de los documentos cuyo nro de socio >3 y la fecha de emisión de la cuota sea mayor o igual a “01/01/2014”.

    ![crud-9](images/crud-9.png)

10. Idem consulta anterior, pero sólo mostrar los atributos apellido, nombre y dni.

    ![crud-10](images/crud-10.png)

11. Idem consulta anterior, pero sólo informar la cantidad de documentos que cumplen con la condición.

    ![crud-11](images/crud-11.png)

12. Actualizar los documentos que cumplan con la condición del punto 9. incorporando en los mismos un nuevo atributo “codigoInterno” con valor 1001.

    ![crud-12](images/crud-12.png)

13. Obtener un listado de todos los documentos de la colección que contenga los datos de los socios que posean el atributo codigoInterno, formateados de manera organizada (pretty).

    <img src="images/crud-13.png" alt="crud-13" width="70%">

14. Obtener los documentos del punto anterior ordenados en forma descendente por apellido y por nombre.

    ![crud-14](images/crud-14.png)

15. Actualice la colección agregando una nueva cuota para cada uno de los socios, con los siguientes datos:

    | Nro_cuota | Fecha Emision | Fecha Vencimiento | Importe |
    | ---: | ---: | ---: | ---: |
    | 10 | 01/09/2014 | 10/09/2014 | 410 |

    > db.socios.updateMany({}, { $push : { cuotas: { nro_cuota: 10, fecha_emision: ISODate('2014-09-01 00:00:00Z'), fecha_vencimiento: ISODate('2014-09-10 00:00:00Z'), importe: 410 } } })

    ![crud-15](images/crud-15.png)

16. Insertar un nuevo socio que practicará dos deportes RUGBY y GOLF con los siguientes datos y con la cuota 10 con iguales valores del punto anterior y Fecha de Pago “03/09/2014”. Los datos del socio son nro 155155, apellido Valotta, nombre Emiliano, dni 28333333 y dirección Conde 454 CABA.

    <img src="images/crud-16.png" alt="crud-16" width="70%">

17. Eliminar el deporte RUGBY del socio con apellido “Valotta”.

    ![crud-17](images/crud-17.png)

18. Agregar deporte GOLF a los socios con 112323 y 114536.

    ![crud-18](images/crud-18.png)

19. Agregar los deportes GOLF y TENNIS a los socios con apellido “Malvasi”.

    ![crud-19](images/crud-19.png)

<br>

## Aggregation Framework (Enunciado detallado + Resolución)

> 📌 **Aclaración:** Cuando se pide basarce en el punto anterior, implica utilizar la misma sentencia y continuar agregando cláusulas para resolver el punto

Se requiere: 

1. Realizar una consulta que devuelva la siguiente información: deporte y total de ingresos por deporte. 

    <img src="images/aggregation-1.png" alt="aggregation-1" width="80%">

2. Basado en la consulta del punto 1, mostrar sólo el deporte que tenga el mayor ingreso.

    <img src="images/aggregation-2.png" alt="aggregation-2" width="80%">

3. Basado en la consulta del punto 1, mostrar sólo los deportes que tengan un ingreso superior a un determinado valor puesto por usted. 

    <img src="images/aggregation-3.png" alt="aggregation-3" width="80%">

4. Se requiere obtener un reporte que contenga la siguiente información, nro de socio, apellido y nombre y cantidad de deportes que practica, ordenado por apellido. 

    > Despues me di cuenta que se podia hacer lo mismo de forma mas simple sin unwind, usando size

    ![aggregation-4](images/aggregation-4.png)

5. Basados en la consulta del punto 4 informar sólo los socios cuyo número de socio es mayor o igual a 120000 (en el caso de no mostrar resultados, poner un número acorde a los datos que poseen). 

    ![aggregation-5](images/aggregation-5.png)

6. Basados en la consulta del punto 5 informar, informar solamente la cantidad de socios que cumplen con esta condición. 

    <img src="images/aggregation-6.png" alt="aggregation-6" width="80%">

7. Se requiere realizar una consulta que devuelva la siguiente información: deporte y cantidad de socios que lo practican, ordenado en forma descendente por cantidad de socios. 

    <img src="images/aggregation-7.png" alt="aggregation-7" width="80%">

<br>

Se pueden ver todas las consultas realizadas en el siguiente
[archivo](consultas.mongodb.js)

## Versiones utilizadas

> **MongoDB** 7.0.14 y **mongosh** 2.3.1.

## Cómo ejecutarlo

1. Iniciar un servidor MongoDB local.
2. Conectarse con un shell compatible y utilizar la base `db1`, que el script selecciona al inicio.
3. Partir de `db1` vacía o sin datos de una ejecución anterior: el archivo incluye los inserts iniciales y, si se lo vuelve a ejecutar sobre la misma base, duplicará documentos y cuotas.
4. Ejecutar el archivo completo, en orden, por ejemplo con `load("consultas.mongodb.js")`.
5. No ejecutar las consultas de forma aislada ni fuera de orden: las agregaciones del final dependen de las modificaciones realizadas en los puntos 12 y 15 a 19 del CRUD.
