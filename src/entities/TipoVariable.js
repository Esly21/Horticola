const TipoVariable = {
  name: "TipoVariable",
  type: "object",
  properties: {
    nombre: {
      type: "string",
      description: "Nombre del tipo de variable"
    },
    descripcion: {
      type: "string",
      description: "Descripción del tipo"
    }
  },
  required: [
    "nombre"
  ]
}
export default TipoVariable;
