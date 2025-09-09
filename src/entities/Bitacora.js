const Bitacora = {
  name: "Bitacora",
  type: "object",
  properties: {
    id_siembra: {
      type: "string",
      description: "ID de la siembra"
    },
    fecha_seguimiento: {
      type: "string",
      format: "date",
      description: "Fecha del seguimiento"
    },
    id_tipo_reporte: {
      type: "string",
      description: "ID del tipo de reporte"
    },
    crecimiento: {
      type: "string",
      description: "Estado del crecimiento"
    },
    observaciones: {
      type: "string",
      description: "Observaciones del seguimiento"
    },
    temperatura_actual: {
      type: "number",
      description: "Temperatura actual"
    },
    humedad_actual: {
      type: "number",
      description: "Humedad actual"
    }
  },
  required: [
    "id_siembra"
  ]
};

export default Bitacora;
