const PeriodoCrecimiento = {
  name: "PeriodoCrecimiento",
  type: "object",
  properties: {
    rango_menor: {
      type: "number",
      description: "Rango menor en días"
    },
    rango_mayor: {
      type: "number",
      description: "Rango mayor en días"
    }
  },
  required: [
    "rango_menor",
    "rango_mayor"
  ]
};

export default PeriodoCrecimiento;
