const Unidad = {
  name: "Unidad",
  type: "object",
  properties: {
    nombre: {
      type: "string",
      description: "Nombre de la unidad"
    },
    simbolo: {
      type: "string",
      description: "Símbolo de la unidad"
    }
  },
  required: [
    "nombre"
  ]
}
export default Unidad;
