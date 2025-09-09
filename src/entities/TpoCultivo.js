const TipoCultivo = {
  name: "TipoCultivo",
  type: "object",
  properties: {
    nombre: {
      type: "string",
      description: "Nombre del tipo de cultivo"
    }
  },
  required: [
    "nombre"
  ]
}
export default TipoCultivo;
