const EstadoSiembra = {
  name: "EstadoSiembra",
  type: "object",
  properties: {
    estado: {
      type: "string",
      description: "Estado de la siembra"
    }
  },
  required: [
    "estado"
  ]
};

export default EstadoSiembra;
