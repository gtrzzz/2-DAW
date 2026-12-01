// grafica-envio.js - Grafica de donut del resumen del pedido (Ivan Gutierrez)
// Basado en dashboard.js del ejemplo Dashboard de Bootstrap 5.3.
// Usa la libreria Chart.js, que se carga en envio.html antes que este archivo.

(() => {
  'use strict'

  // Buscamos el <canvas> donde se dibuja la grafica (id="graficaEnvio" en envio.html)
  const ctx = document.getElementById('graficaEnvio')

  new Chart(ctx, {
    type: 'doughnut', // grafica de donut. Para quesito completo poner 'pie'
    data: {
      labels: ['Artículos', 'Envío'],
      datasets: [{
        // Lo que cuestan los articulos y lo que cuesta el envio
        data: [99.84, 4.99],
        backgroundColor: ['#6f42c1', '#ffc107']
      }]
    },
    options: {
      plugins: {
        legend: { position: 'bottom' } // leyenda debajo de la grafica
      }
    }
  })
})()
