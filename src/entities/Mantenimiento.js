const Mantenimiento = {
  name: "Mantenimiento",
  type: "object",
  properties: {
    periodicidad: {
      type: "string",
      description: "Periodicidad del mantenimiento"
    },
    descripcion: {
      type: "string",
      description: "Descripción del mantenimiento"
    }
  },
  required: [
    "periodicidad",
    "descripcion"
  ]
};
export default Mantenimiento;
