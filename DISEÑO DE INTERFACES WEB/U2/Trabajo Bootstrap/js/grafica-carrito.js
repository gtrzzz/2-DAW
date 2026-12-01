// grafica-carrito.js - Grafica de barras del carrito (Ivan Gutierrez)
// Basado en dashboard.js del ejemplo Dashboard de Bootstrap 5.3.
// Usa la libreria Chart.js, que se carga en carrito.html antes que este archivo.

(() => {
  'use strict'

  // Buscamos el <canvas> donde se dibuja la grafica (id="graficaCarrito" en carrito.html)
  const ctx = document.getElementById('graficaCarrito')

  // new Chart(donde, opciones): crea la grafica
  new Chart(ctx, {
    type: 'bar', // tipo de grafica. Otros: 'line' (lineas), 'pie' (quesito), 'doughnut' (donut)
    data: {
      // Nombres que salen debajo de cada barra
      labels: ['Auriculares', 'Mochila', 'Botella x2', 'Envío'],
      datasets: [{
        label: 'Importe (€)',
        // Valores de cada barra (mismo orden que labels). Si cambia el carrito, cambiar aqui
        data: [39.99, 29.95, 29.90, 4.99],
        // Un color para cada barra
        backgroundColor: ['#6f42c1', '#198754', '#20c997', '#ffc107'],
        borderRadius: 6 // esquinas redondeadas de las barras
      }]
    },
    options: {
      plugins: {
        legend: { display: false } // sin leyenda (con una sola serie no hace falta)
      },
      scales: {
        y: { beginAtZero: true } // el eje Y empieza en 0
      }
    }
  })
})()
