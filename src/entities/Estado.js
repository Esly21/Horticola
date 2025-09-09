const Estado = {
  name: "Estado",
  type: "object",
  properties: {
    tipo: {
      type: "string",
      description: "Tipo de estado"
    }
  },
  required: [
    "tipo"
  ]
};

export default Estado;
