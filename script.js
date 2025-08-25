document.getElementById("btnEvaluar").addEventListener("click", function() {
  const valor = parseFloat(document.getElementById("impedancia").value);
  const resultadoDiv = document.getElementById("resultado");
  const estrellasSpan = document.getElementById("estrellas");
  const explicacionP = document.getElementById("explicacion");

  if (isNaN(valor) || valor <= 0) {
    alert("Por favor ingrese un valor válido de impedancia.");
    return;
  }

  let estrellas = 0;
  let titulo = "";
  let detalle = "";

  // Rangos de impedancia -> calidad + riesgos
  if (valor < 50) {
    estrellas = 1;
    titulo = "Muy baja calidad";
    detalle = `
      <p>⚠️ <b>Contraindicaciones:</b> La impedancia es muy baja, lo que indica posible adulteración con agua o leche en mal estado.</p>
      <p>❌ <b>Riesgos para la salud:</b> Puede provocar malestares digestivos y favorecer el crecimiento bacteriano.</p>
      <p>💡 <b>Sugerencia:</b> No consumir. Revisar cadena de frío y condiciones de almacenamiento.</p>
    `;
  } else if (valor < 100) {
    estrellas = 2;
    titulo = "Calidad deficiente";
    detalle = `
      <p>⚠️ <b>Contraindicaciones:</b> Impedancia baja, leche con bajo nivel de sólidos totales y nutrientes.</p>
      <p>❌ <b>Riesgos:</b> Mayor probabilidad de contaminación microbiana y pérdida de valor nutricional.</p>
      <p>💡 <b>Sugerencia:</b> Usar solo para derivados lácteos tras pasteurización estricta.</p>
    `;
  } else if (valor < 150) {
    estrellas = 3;
    titulo = "Calidad media";
    detalle = `
      <p>ℹ️ <b>Características:</b> Apta para consumo, pero no garantiza el máximo aporte nutricional.</p>
      <p>❌ <b>Riesgos:</b> Si no se refrigera correctamente, puede deteriorarse más rápido.</p>
      <p>💡 <b>Sugerencia:</b> Consumir pronto y preferir para uso doméstico.</p>
    `;
  } else if (valor < 200) {
    estrellas = 4;
    titulo = "Buena calidad";
    detalle = `
      <p>✅ <b>Características:</b> Buena composición nutricional y dentro de los parámetros recomendados.</p>
      <p>⚠️ <b>Precaución:</b> Mantener refrigeración constante para evitar alteraciones.</p>
      <p>💡 <b>Sugerencia:</b> Recomendada para consumo directo y derivados de buena calidad.</p>
    `;
  } else {
    estrellas = 5;
    titulo = "Excelente calidad";
    detalle = `
      <p>🌟 <b>Características:</b> Leche óptima, con excelentes parámetros de frescura y calidad nutricional.</p>
      <p>👍 <b>Riesgo:</b> Muy bajo riesgo sanitario si se mantiene la cadena de frío.</p>
      <p>💡 <b>Sugerencia:</b> Producto altamente recomendable para todo tipo de consumo.</p>
    `;
  }

  // Mostrar estrellas
  estrellasSpan.innerHTML = "★".repeat(estrellas) + "☆".repeat(5 - estrellas);

  // Mostrar card bonita con Bootstrap
  explicacionP.innerHTML = `
    <div class="card shadow mt-3">
      <div class="card-body">
        <h5 class="card-title text-primary">${titulo}</h5>
        <div class="card-text">${detalle}</div>
      </div>
    </div>
  `;

  resultadoDiv.style.display = "block";

  // -------------------------
  // Gráfico con Chart.js mejorado (todas las columnas + destaque)
  // -------------------------
  const ctx = document.getElementById("grafico").getContext("2d");
  if (window.miGrafico) {
    window.miGrafico.destroy();
  }

  // Etiquetas de calidad
  const etiquetas = [
    "Muy baja (<50)",
    "Deficiente (50-99)",
    "Media (100-149)",
    "Buena (150-199)",
    "Excelente (200+)"
  ];

  // Valores representativos de cada rango
  const valoresReferencia = [25, 75, 125, 175, 225];

  // Identificar índice según valor ingresado
  let indice = 0;
  if (valor < 50) indice = 0;
  else if (valor < 100) indice = 1;
  else if (valor < 150) indice = 2;
  else if (valor < 200) indice = 3;
  else indice = 4;

  // Colores suaves
  const colores = ["#f8d7da", "#ffe5b4", "#fff3cd", "#cfe2ff", "#d1e7dd"];
  const bordes = colores.map((c, i) => i === indice ? "#000" : c);

  window.miGrafico = new Chart(ctx, {
    type: "bar",
    data: {
      labels: etiquetas,
      datasets: [
        {
          label: "Referencia de calidad (Ω)",
          data: valoresReferencia,
          backgroundColor: colores,
          borderColor: bordes,
          borderWidth: colores.map((_, i) => i === indice ? 3 : 1) // más grueso en la seleccionada
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context) {
              if (context.dataIndex === indice) {
                return "Su muestra: " + valor + " Ω";
              }
              return "Referencia: " + context.formattedValue + " Ω";
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: "Impedancia (Ω)" }
        }
      }
    }
  });
});
