const aplicacion = {
  name: "Aplicacion",
  type: "object",
  properties: {
    descripcion: {
      type: "string",
      description: "Descripción de la aplicación"
    },
    forma_de_aplicacion: {
      type: "string",
      description: "Forma de aplicación del nutriente"
    }
  },
  required: [
    "descripcion",
    "forma_de_aplicacion"
  ]
};

export default aplicacion;
