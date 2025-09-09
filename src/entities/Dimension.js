const Dimension = {
  name: "Dimension",
  type: "object",
  properties: {
    altura: {
      type: "number",
      description: "Altura en metros"
    },
    ancho: {
      type: "number",
      description: "Ancho en metros"
    },
    largo: {
      type: "number",
      description: "Largo en metros"
    }
  },
  required: [
    "altura",
    "ancho",
    "largo"
  ]
};

export default Dimension;

