const Alerta = {
  name: "Alerta",
  type: "object",
  properties: {
    id_siembra: {
      type: "string",
      description: "ID de la siembra asociada"
    },
    titulo: {
      type: "string",
      description: "Título de la alerta"
    },
    mensaje: {
      type: "string",
      description: "Mensaje de la alerta"
    },
    fecha: {
      type: "string",
      format: "date-time",
      description: "Fecha de la alerta"
    },
    severidad: {
      type: "string",
      enum: [
        "critical",
        "warning",
        "info"
      ],
      default: "info",
      description: "Nivel de severidad de la alerta"
    },
    id_estado: {
      type: "string",
      description: "ID del estado de la alerta (Pendiente, Resuelta)"
    },
    id_usuario: {
      type: "string",
      description: "ID del usuario asignado"
    }
  },
  required: [
    "titulo",
    "mensaje"
  ]
};

export default Alerta;
