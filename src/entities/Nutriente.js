const Nutriente = {
  name: "Nutriente",
  type: "object",
  properties: {
    nombre: {
      type: "string",
      description: "Nombre del nutriente"
    },
    descripcion: {
      type: "string",
      description: "Descripción del nutriente"
    },
    dosis: {
      type: "string",
      description: "Dosis recomendada"
    },
    forma_de_aplicacion: {
      type: "string",
      description: "Forma de aplicación"
    },
    costo: {
      type: "number",
      description: "Costo del nutriente"
    },
    imagen: {
      type: "string",
      description: "URL de la imagen"
    },
    id_forma_aplicacion: {
      type: "string",
      description: "ID de la forma de aplicación"
    }
  },
  required: [
    "nombre",
    "costo"
  ]
};

export default Nutriente;
