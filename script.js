// Seleccionar elementos
const input = document.querySelector("#salarioBruto");
const boton = document.querySelector("#btnCalcular");
const resultado = document.querySelector("#resultado");
const monto = document.querySelector("#montoNeto");
const porcentaje = document.querySelector("#porcentaje");

// Evento click
boton.addEventListener("click", () => {
  
  const salario = Number(input.value);

  let retencion;

  // Calcular impuesto
  if (salario > 30000) {
    retencion = 20;
  } else {
    retencion = 15;
  }

  // Calcular neto mensual
  const netoAnual = salario * (1 - retencion / 100);
  const netoMensual = netoAnual / 12;

  // Mostrar resultados
  monto.textContent = netoMensual.toFixed(2);
  porcentaje.textContent = retencion;

  resultado.classList.remove("hidden");

  // Cambiar color según el sueldo
  if (retencion === 20) {
    monto.classList.add("alto");
    monto.classList.remove("bajo");
  } else {
    monto.classList.add("bajo");
    monto.classList.remove("alto");
  }
});