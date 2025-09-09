const AsignaSiembra = {
  name: "AsignaSiembra",
  type: "object",
  properties: {
    id_siembra: {
      type: "string",
      description: "ID de la siembra"
    },
    id_cultivo: {
      type: "string",
      description: "ID del cultivo"
    }
  },
  required: [
    "id_siembra",
    "id_cultivo"
  ]
};

export default AsignaSiembra;
