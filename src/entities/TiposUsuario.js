const TiposUsuario = {
  name: "TipoUsuario",
  type: "object",
  properties: {
    tipo: {
      type: "string",
      description: "Tipo de usuario (Admin, Agricultor, Técnico)"
    }
  },
  required: [
    "tipo"
  ]
}
export default TiposUsuario;
