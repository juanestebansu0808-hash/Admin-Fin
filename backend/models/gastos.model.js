const database = require("../db/conexion_db");

class GastosModel {
static async ObtenerGastos() {
const [resultado] = await database.query(`
SELECT
registros.id_registro,
registros.monto,
registros.fecha,
registros.tipo,
categorias.nombre AS categoria
FROM registros
INNER JOIN categorias
ON registros.id_categoria = categorias.id_categoria
`);

console.log(resultado);
return resultado;
}

static async ObtenerRegistros() {
    const [resultado] = await database.query("SELECT * FROM categorias");
    return resultado;
  }
}

module.exports = GastosModel;
