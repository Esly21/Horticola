const SiembraNutriente = {
  name: "SiembraNutriente",
  type: "object",
  properties: {
    id_siembra: {
      type: "string",
      description: "ID de la siembra"
    },
    id_nutriente: {
      type: "string",
      description: "ID del nutriente"
    },
    cantidad: {
      type: "number",
      description: "Cantidad aplicada"
    },
    costo_parcial: {
      type: "number",
      description: "Costo parcial del nutriente"
    }
  },
  required: [
    "id_siembra",
    "id_nutriente"
  ]
}
export default SiembraNutriente;
