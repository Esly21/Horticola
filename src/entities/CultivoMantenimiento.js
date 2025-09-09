const CultivoMantenimiento = {
  name: "CultivoMantenimiento",
  type: "object",
  properties: {
    id_cultivo: {
      type: "string",
      description: "ID del cultivo"
    },
    id_mantenimiento: {
      type: "string",
      description: "ID del mantenimiento"
    }
  },
  required: [
    "id_cultivo",
    "id_mantenimiento"
  ]
};

export default CultivoMantenimiento;
