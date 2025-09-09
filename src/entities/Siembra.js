const Siembra = {
  name:"Siembra",
  type:"object",
  properties: {
    id_usuario: {
      type: "string",
      description: "ID del usuario responsable"
    },
    fecha_inicio: {
      type: "string",
      format: "date",
      description: "Fecha de inicio de siembra"
    },
    fecha_cosecha: {
      type: "string",
      format: "date",
      description: "Fecha estimada de cosecha"
    },
    inversion: {
      type: "number",
      description: "Inversión total"
    },
    notas: {
      type: "string",
      description: "Notas adicionales"
    },
    id_tamaño: {
      type: "string",
      description: "ID del tamaño"
    },
    id_estado_siembra: {
      type: "string",
      description: "ID del estado de siembra"
    }
  },
  required: [
    "id_usuario"
  ]
}
export default Siembra;
