const TipoReporte = {
  name: "TipoReporte",
  type: "object",
  properties: {
    descripcion: {
      type: "string",
      description: "Descripción del reporte"
    },
    tipo: {
      type: "string",
      description: "Tipo de reporte"
    }
  },
  required: [
    "tipo"
  ]
}
export default TipoReporte;
