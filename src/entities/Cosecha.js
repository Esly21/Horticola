const Cosecha = {
  name: "Cosecha",
  type: "object",
  properties: {
    id_siembra: {
      type: "string",
      description: "ID de la siembra"
    },
    fecha_cosecha: {
      type: "string",
      format: "date",
      description: "Fecha real de cosecha"
    },
    cantidad: {
      type: "number",
      description: "Cantidad cosechada"
    },
    calidad: {
      type: "string",
      description: "Calidad del producto"
    },
    ingresos: {
      type: "number",
      description: "Ingresos obtenidos"
    },
    observaciones: {
      type: "string",
      description: "Observaciones de la cosecha"
    }
  },
  required: [
    "id_siembra"
  ]
};

export default Cosecha;
