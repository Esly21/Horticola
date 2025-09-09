const Rango = {
  name: "Rango",
  type: "object",
  properties: {
    temperatura_max: {
      type: "number",
      description: "Temperatura máxima"
    },
    temperatura_min: {
      type: "number",
      description: "Temperatura mínima"
    },
    humedad_max: {
      type: "number",
      description: "Humedad máxima"
    },
    humedad_min: {
      type: "number",
      description: "Humedad mínima"
    },
    luminosidad_max: {
      type: "number",
      description: "Luminosidad máxima"
    },
    luminosidad_min: {
      type: "number",
      description: "Luminosidad mínima"
    }
  },
  required: [
    "temperatura_max",
    "temperatura_min",
    "humedad_max",
    "humedad_min"
  ]
};

export default Rango;
