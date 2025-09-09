const VariableAmbiental = {
  name: "VariableAmbiental",
  type: "object",
  properties: {
    id_siembra: {
      type: "string",
      description: "ID de la siembra"
    },
    id_sensor: {
      type: "string",
      description: "ID del sensor"
    },
    id_tipo_variable: {
      type: "string",
      description: "ID del tipo de variable"
    },
    id_unidad: {
      type: "string",
      description: "ID de la unidad"
    },
    valor: {
      type: "number",
      description: "Valor medido"
    },
    fecha_hora: {
      type: "string",
      format: "date-time",
      description: "Fecha y hora de la medición"
    }
  },
  required: [
    "id_siembra",
    "valor",
    "fecha_hora"
  ]
}
export default VariableAmbiental;
