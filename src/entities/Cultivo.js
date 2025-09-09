const Cultivo = {
  name: "Cultivo",
  type: "object",
  properties: {
    nombre_cientifico: {
      type: "string",
      description: "Nombre científico del cultivo"
    },
    nombre_comun: {
      type: "string",
      description: "Nombre común del cultivo"
    },
    descripcion: {
      type: "string",
      description: "Descripción del cultivo"
    },
    imagen: {
      type: "string",
      description: "URL de la imagen"
    },
    id_tipo_cultivo: {
      type: "string",
      description: "ID del tipo de cultivo"
    },
    tiempo_riego: {
      type: "integer",
      description: "Tiempo de riego en días"
    },
    tiempo_cosecha: {
      type: "integer",
      description: "Tiempo hasta cosecha en días"
    },
    id_tipo_siembra: {
      type: "string",
      description: "ID del tipo de siembra"
    },
    profundidad_semilla: {
      type: "number",
      description: "Profundidad de siembra en cm"
    },
    iluminacion: {
      type: "boolean",
      description: "Requiere iluminación especial"
    },
    costo: {
      type: "number",
      description: "Costo estimado"
    },
    sector: {
      type: "string",
      description: "Sector del cultivo"
    },
    parcela: {
      type: "string",
      description: "Parcela del cultivo"
    },
    id_periodo: {
      type: "string",
      description: "ID del periodo de crecimiento"
    },
    cantidad_de_plantas: {
      type: "integer",
      description: "Cantidad de plantas"
    },
    id_rango: {
      type: "string",
      description: "ID del rango ambiental"
    },
    id_dimension: {
      type: "string",
      description: "ID de las dimensiones"
    }
  },
  required: [
    "nombre_cientifico"
  ]
};
export default Cultivo;