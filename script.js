const inputTemperatura = document.getElementById("temperatura");
const selectUnidad = document.getElementById("unidad");
const botonConvertir = document.getElementById("btnConvertir");
const resultado = document.getElementById("resultado");

const conversiones = {
  celsius: [
    ["Kelvin", v => (v + 273.15).toFixed(2)],
    ["Fahrenheit", v => ((v * 9) / 5 + 32).toFixed(2)]
  ],
  kelvin: [
    ["Celsius", v => (v - 273.15).toFixed(2)],
    ["Fahrenheit", v => (((v - 273.15) * 9) / 5 + 32).toFixed(2)]
  ],
  fahrenheit: [
    ["Celsius", v => (((v - 32) * 5) / 9).toFixed(2)],
    ["Kelvin", v => ((((v - 32) * 5) / 9) + 273.15).toFixed(2)]
  ]
};

botonConvertir.addEventListener("click", convertirTemperatura);

function convertirTemperatura() {
  const valor = inputTemperatura.value.trim();
  const unidad = selectUnidad.value;
  const numero = Number(valor);

  if (!valor) return mostrarError("Error: debes ingresar una temperatura.");
  if (Number.isNaN(numero)) return mostrarError("Error: el dato ingresado debe ser un número.");

  const filas = conversiones[unidad].map(
    ([label, fn]) => `<div class="result-item"><p><strong>${label}:</strong> ${fn(numero)}</p></div>`
  );

  resultado.innerHTML = `
    <div class="result-item"><p><strong>Entrada:</strong> ${valor} ${capitalizar(unidad)}</p></div>
    ${filas.join("")}
  `;

  console.log("Entrada:", valor, unidad);
  filas.forEach(fila => console.log(fila.replace(/<[^>]+>/g, "").trim()));
}

function mostrarError(mensaje) {
  resultado.innerHTML = `<p id="error">${mensaje}</p>`;
  console.log(mensaje);
}

function capitalizar(texto) {
  return texto[0].toUpperCase() + texto.slice(1);
}
