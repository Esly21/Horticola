const TipoSiembra =  {
  name: "TipoSiembra",
  type: "object",
  properties: {
    nombre: {
      type: "string",
      description: "Nombre del tipo de siembra"
    },
    descripcion: {
      type: "string",
      description: "Descripción del tipo de siembra"
    }
  },
  required: [
    "nombre",
    "descripcion"
  ]
}
export default TipoSiembra;
