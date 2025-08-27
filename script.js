let grafico = null;

document.getElementById("btnEvaluar").addEventListener("click", () => {
  const valor = parseFloat(document.getElementById("impedancia").value);
  const errorMsg = document.getElementById("errorMsg");

  // Reset error
  errorMsg.style.display = "none";
  errorMsg.innerText = "";
  document.getElementById("resultado").style.display = "none";

  // Validaciones de rango
  if (isNaN(valor) || valor <= 0 || valor > 250) {
    errorMsg.style.display = "block";
    errorMsg.innerText = "⚠️ Valor ingresado inválido. Debe estar entre 1 y 250 Ω.";
    return;
  }

  let estrellas = 0, titulo = "", detalleItems = [];
  let grasa=0, proteina=0, suero=0;

  if (valor < 50) {
    estrellas = 1;
    titulo = "Muy baja calidad";
    detalleItems = [
      { text: "La impedancia extremadamente baja refleja adulteración con agua o deterioro microbiológico.", class: "contra" },
      { text: "El consumo puede provocar gastroenteritis y proliferación de bacterias (E. coli, Salmonella, Listeria).", class: "riesgo" },
      { text: "No apta para consumo. Retirar del mercado y revisar cadena de frío y prácticas de ordeño.", class: "sugerencia" }
    ];
    grasa=1.8; proteina=2.4; suero=91;
  } else if (valor < 100) {
    estrellas = 2;
    titulo = "Calidad deficiente";
    detalleItems = [
      { text: "Disminución de sólidos totales (grasas, proteínas, lactosa).", class: "contra" },
      { text: "Mayor probabilidad de contaminación microbiana y pérdida de estabilidad fisicoquímica.", class: "riesgo" },
      { text: "Usar solo tras pasteurización rigurosa. Adecuada para derivados de bajo riesgo.", class: "sugerencia" }
    ];
    grasa=2.5; proteina=2.8; suero=88;
  } else if (valor < 150) {
    estrellas = 3;
    titulo = "Calidad media";
    detalleItems = [
      { text: "Apta para consumo, aunque no en condiciones óptimas. Proteínas y grasas moderadas.", class: "contra" },
      { text: "Si se rompe la cadena de frío, se deteriora rápidamente y puede proliferar bacterias.", class: "riesgo" },
      { text: "Consumir en corto plazo. Adecuada para uso doméstico, no recomendada para lactantes o inmunodeprimidos.", class: "sugerencia" }
    ];
    grasa=3.2; proteina=3.1; suero=86;
  } else if (valor < 200) {
    estrellas = 4;
    titulo = "Buena calidad";
    detalleItems = [
      { text: "Buena composición nutricional y parámetros recomendados de frescura.", class: "contra" },
      { text: "Altamente perecedera: requiere refrigeración constante.", class: "riesgo" },
      { text: "Recomendada para consumo directo y derivados como quesos y yogures.", class: "sugerencia" }
    ];
    grasa=3.9; proteina=3.3; suero=85;
  } else {
    estrellas = 5;
    titulo = "Excelente calidad";
    detalleItems = [
      { text: "Óptimos niveles de sólidos totales y equilibrio nutricional sobresaliente.", class: "contra" },
      { text: "Riesgos mínimos si se mantiene cadena de frío y buenas prácticas de almacenamiento.", class: "riesgo" },
      { text: "Altamente recomendable para todo tipo de consumo y derivados premium.", class: "sugerencia" }
    ];
    grasa=4.6; proteina=3.5; suero=83;
  }

  // Mostrar resultados
  document.getElementById("resultado").style.display = "block";
  document.getElementById("estrellas").innerText = "★".repeat(estrellas) + "☆".repeat(5 - estrellas);
  document.getElementById("titulo").innerText = titulo;

  // Renderizar detalles como lista
  const detalleContainer = document.getElementById("detalle");
  detalleContainer.innerHTML = "";
  detalleItems.forEach(item => {
    const li = document.createElement("li");
    li.classList.add(item.class);
    li.innerText = item.text;
    detalleContainer.appendChild(li);
  });

  // Actualizar tabla
  document.getElementById("grasa").innerText = grasa.toFixed(1);
  document.getElementById("proteina").innerText = proteina.toFixed(1);
  document.getElementById("suero").innerText = suero.toFixed(1);

  // Gráfico
  const ctx = document.getElementById("grafico").getContext("2d");
  if (grafico) grafico.destroy();

  const etiquetas = [
    "Muy baja (<50)",
    "Deficiente (50-99)",
    "Media (100-149)",
    "Buena (150-199)",
    "Excelente (200+)"
  ];
  const valoresReferencia = [25, 75, 125, 175, 225];
  let indice = valor < 50 ? 0 : valor < 100 ? 1 : valor < 150 ? 2 : valor < 200 ? 3 : 4;

  const colores = ["#f8d7da", "#ffe5b4", "#fff3cd", "#cfe2ff", "#d1e7dd"];
  const bordes = colores.map((c, i) => i === indice ? "#000" : c);
  const grosor = colores.map((_, i) => i === indice ? 4 : 1);

  grafico = new Chart(ctx, {
    type: "bar",
    data: {
      labels: etiquetas,
      datasets: [{
        label: "Referencia (Ω)",
        data: valoresReferencia,
        backgroundColor: colores,
        borderColor: bordes,
        borderWidth: grosor
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) =>
              context.dataIndex === indice
                ? `Su muestra: ${valor} Ω`
                : `Referencia: ${context.formattedValue} Ω`
          }
        }
      },
      scales: {
        y: { beginAtZero: true, title: { display: true, text: "Impedancia (Ω)" } }
      }
    }
  });
});
