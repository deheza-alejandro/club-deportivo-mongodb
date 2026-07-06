use('db1');

$comment: "inserts iniciales" 
db.socios.insert({
	nro_socio: 112323,
	nombre: "Juan Cruz",
	apellido: "Biroccio",
	dni: 27787688,
	direccion: "Pje Bollini 778 - CABA",
	deportes: ["RUGBY"],
	cuotas: [
		{
			nro_cuota: 1,
			fecha_emision: ISODate('2014-01-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-01-10 00:00:00Z'),
			importe: 325,
			fecha_pago: ISODate('2014-01-07 00:00:00Z')
		},
		{
			nro_cuota: 2,
			fecha_emision: ISODate('2014-02-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-02-10 00:00:00Z'),
			importe: 325,
			fecha_pago: ISODate('2014-02-06 00:00:00Z')
		},
		{
			nro_cuota: 3,
			fecha_emision: ISODate('2014-03-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-03-10 00:00:00Z'),
			importe: 325,
			fecha_pago: ISODate('2014-03-07 00:00:00Z')
		},
		{
			nro_cuota: 4,
			fecha_emision: ISODate('2014-04-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-04-10 00:00:00Z'),
			importe: 358
		}
	]
})
db.socios.insert({
	nro_socio: 113245,
	nombre: "Martina",
	apellido: "Pardo",
	dni: 25787777,
	direccion: "J. Newbery 4633 - CABA",
	deportes: ["HOCKEY S/ CESPED", "CESTO BALL"],
	cuotas: [
		{
			nro_cuota: 1,
			fecha_emision: ISODate('2014-01-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-01-10 00:00:00Z'),
			importe: 325,
			fecha_pago: ISODate('2014-01-05 00:00:00Z')
		},
		{
			nro_cuota: 2,
			fecha_emision: ISODate('2014-02-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-02-10 00:00:00Z'),
			importe: 325
		}
	]
})
db.socios.insert({
	nro_socio: 114536,
	nombre: "Miguel",
	apellido: "Suparo",
	dni: 23787399,
	direccion: "B. Mitre 987 9no A - CABA",
	deportes: ["RUGBY", "TENNIS"],
	cuotas: [
		{
			nro_cuota: 1,
			fecha_emision: ISODate('2014-01-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-01-10 00:00:00Z'),
			importe: 275,
			fecha_pago: ISODate('2014-01-08 00:00:00Z')
		},
		{
			nro_cuota: 2,
			fecha_emision: ISODate('2014-02-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-02-10 00:00:00Z'),
			importe: 275,
			fecha_pago: ISODate('2014-02-04 00:00:00Z')
		},
		{
			nro_cuota: 3,
			fecha_emision: ISODate('2014-03-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-03-10 00:00:00Z'),
			importe: 275,
			fecha_pago: ISODate('2014-03-09 00:00:00Z')
		}
	]
})
db.socios.insert({
	nro_socio: 120778,
	nombre: "Soledad",
	apellido: "Malvasi",
	dni: 25373789,
	direccion: "Rojas 1123 11vo 10 - CABA",
	deportes: ["HOCKEY S/ CESPED"],
	cuotas: [
		{
			nro_cuota: 1,
			fecha_emision: ISODate('2014-01-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-01-10 00:00:00Z'),
			importe: 275
		}
	]
})
db.socios.insert({
	nro_socio: 121567,
	nombre: "Rodolfo",
	apellido: "Broggi",
	dni: 21667984,
	direccion: "J. B. Justo 6557 - CABA",
	deportes: ["RUGBY", "TENNIS"],
	cuotas: [
		{
			nro_cuota: 1,
			fecha_emision: ISODate('2014-01-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-01-10 00:00:00Z'),
			importe: 325,
			fecha_pago: ISODate('2014-01-06 00:00:00Z')
		},
		{
			nro_cuota: 2,
			fecha_emision: ISODate('2014-02-01 00:00:00Z'),
			fecha_vencimiento: ISODate('2014-02-10 00:00:00Z'),
			importe: 325
		}
	]
})

$comment: "1. Obtener todos los documentos de la colección que contenga a los socios."
db.socios.find()

$comment: "2. Obtener todos los documentos de forma organizada (pretty)."
db.socios.find().pretty()

$comment: "3. Obtener un array con los primeros 3 documentos de una colección."
db.socios.find().limit(3).toArray()

$comment: "4. Obtener todos los apellidos y nombres de los socios que practican RUGBY."
db.socios.find({ deportes: 'RUGBY' }, { _id: 0, apellido:1, nombre:1 })

$comment: "5. Obtener los documentos en un array los próximos 5 documentos, a partir del documento 5."
db.socios.find().limit(5).skip(5).toArray()

$comment: "6. Obtener todos los documentos con todos sus atributos donde en las cuotas su vencimiento sea “10/02/2014”."
db.socios.find({ "cuotas.fecha_vencimiento": ISODate('2014-02-10 00:00:00Z') })

$comment: "7. Obtener el nro de socio, nombre, apellido, dni y deportes de todos los documentos con todos sus atributos donde las cuotas cuyo vencimiento sea “10/02/2014”."
db.socios.find({ "cuotas.fecha_vencimiento": ISODate('2014-02-10 00:00:00Z') }, { _id: 0, nro_socio: 1, nombre: 1, apellido: 1, dni: 1, deportes: 1 })

$comment: "8. Obtener los documentos de la colección que contenga los socios cuyo apellido comienza con ‘B’."
db.socios.find({ apellido: /^B/ })

$comment: "9. Obtener los datos en formato organizado (pretty) de los documentos cuyo nro de socio >3 y la fecha de emisión de la cuota sea mayor o igual a “01/01/2014”."
db.socios.find({ nro_socio: {$gt:3}, "cuotas.fecha_emision": {$gte: ISODate('2014-01-01 00:00:00Z')} }).pretty()

$comment: "10. Idem consulta anterior, pero sólo mostrar los atributos apellido, nombre y dni."
db.socios.find({ nro_socio: {$gt:3}, "cuotas.fecha_emision": {$gte: ISODate('2014-01-01 00:00:00Z')} }, { _id: 0, apellido: 1, nombre: 1, dni: 1 }).pretty()

$comment: "11. Idem consulta anterior, pero sólo informar la cantidad de documentos que cumplen con la condición."
db.socios.find({ nro_socio: {$gt:3}, "cuotas.fecha_emision": {$gte: ISODate('2014-01-01 00:00:00Z')} }).count()

$comment: "12. Actualizar los documentos que cumplan con la condición del punto 9 incorporando en los mismos un nuevo atributo “codigoInterno” con valor 1001."
db.socios.updateMany({ nro_socio: {$gt:3}, "cuotas.fecha_emision": {$gte: ISODate('2014-01-01 00:00:00Z')} }, { $set: {codigoInterno: 1001} })

$comment: "13. Obtener un listado de todos los documentos de la colección que contenga los datos de los socios que posean el atributo codigoInterno, formateados de manera organizada (pretty)."
db.socios.find({ codigoInterno: {$exists:true} }).pretty()

$comment: "14. Obtener los documentos del punto anterior ordenados en forma descendente por apellido y por nombre."
db.socios.find({ codigoInterno: {$exists:true} }).sort({ apellido:-1, nombre:-1 }).pretty()

$comment: "15. Actualice la colección agregando una nueva cuota para cada uno de los socios, con los siguientes datos:"
db.socios.updateMany({}, { $push : { cuotas: { nro_cuota: 10, fecha_emision: ISODate('2014-09-01 00:00:00Z'), fecha_vencimiento: ISODate('2014-09-10 00:00:00Z'), importe: 410 } } })

$comment: "16. Insertar un nuevo socio que practicará dos deportes RUGBY y GOLF con los siguientes datos y con la cuota 10 con iguales valores del punto anterior"
$comment: "y Fecha de Pago “03/09/2014”. Los datos del socio son nro 155155, apellido Valotta, nombre Emiliano, dni 28333333 y dirección Conde 454 CABA."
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

$comment: "17. Eliminar el deporte RUGBY del socio con apellido “Valotta”."
db.socios.update({ apellido: "Valotta" }, {$pull: { deportes: "RUGBY" }})

$comment: "18. Agregar deporte GOLF a los socios con 112323 y 114536."
db.socios.updateMany({ $or:[{nro_socio:112323},{nro_socio:114536}] }, { $push : { deportes: "GOLF" } })

$comment: "19. Agregar los deportes GOLF y TENNIS a los socios con apellido “Malvasi”."
db.socios.updateMany({ apellido: "Malvasi" }, { $push : { deportes: { $each: ["GOLF", "TENNIS"] } } })

$comment: "---------------------------------------------"

$comment: "Aggregation Framework"

$comment: "1. Realizar una consulta que devuelva la siguiente información: deporte y total de ingresos por deporte. "
db.socios.aggregate([
	{ $project: {deportes:1, "cuotas.importe":1, _id:0} },
	{ $unwind: "$deportes" },
	{ $unwind: "$cuotas" },
	{
		$group: {
		_id: "$deportes",
		ingresos: { $sum: "$cuotas.importe" }
		}
	}
])

$comment: "2. Basado en la consulta del punto 1, mostrar sólo el deporte que tenga el mayor ingreso."
db.socios.aggregate([
	{ $project: {deportes:1, "cuotas.importe":1, _id:0} },
	{ $unwind: "$deportes" },
	{ $unwind: "$cuotas" },
	{
		$group: {
		_id: "$deportes",
		ingresos: { $sum: "$cuotas.importe" }
		}
	},
	{ $sort: {ingresos:-1} },
	{ $limit:1}
])

$comment: "3. Basado en la consulta del punto 1, mostrar sólo los deportes que tengan un ingreso superior a un determinado valor puesto por usted."
db.socios.aggregate([
	{ $project: {deportes:1, "cuotas.importe":1, _id:0} },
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

$comment: "4. Se requiere obtener un reporte que contenga la siguiente información, nro de socio, apellido y nombre y cantidad de deportes que practica, ordenado por apellido. "
db.socios.aggregate([
	{ $project: {nro_socio:1, nombre:1, apellido:1, deportes:1, _id:0} },
	{ $unwind: "$deportes" },
	{
		$group: {
		_id: {nro_socio:"$nro_socio", apellido:"$apellido", nombre:"$nombre"},
		cantidad_deportes_que_practica: { $sum: 1 }
		}
	},
	{ $sort: {"_id.apellido": 1} }
])

$comment: "5. Basados en la consulta del punto 4 informar sólo los socios cuyo número de socio es mayor o igual a 120000 (en el caso de no mostrar resultados, poner un número acorde a los datos que poseen)."
db.socios.aggregate([
	{ $project: {nro_socio:1, nombre:1, apellido:1, deportes:1, _id:0} },
	{ $match: { nro_socio: { $gte: 120000 } } },
	{ $unwind: "$deportes" },
	{
		$group: {
		_id: {nro_socio:"$nro_socio", apellido:"$apellido", nombre:"$nombre"},
		cantidad_deportes_que_practica: { $sum: 1 }
		}
	},
	{ $sort: {"_id.apellido": 1} }
])

$comment: "6. Basados en la consulta del punto 5 informar, informar solamente la cantidad de socios que cumplen con esta condición."
db.socios.aggregate([
	{ $project: {nro_socio:1, deportes:1, _id:0} },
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

$comment: "7. Se requiere realizar una consulta que devuelva la siguiente información: deporte y cantidad de socios que lo practican, ordenado en forma descendente por cantidad de socios."
db.socios.aggregate([
	{ $project: {deportes:1, nro_socio:1, _id:0} },
	{ $unwind: "$deportes" },
	{
		$group: {
		_id: "$deportes",
		cant_socios: { $sum: 1 }
		}
	},
	{ $sort: {cant_socios: -1} }
])
