
  const graficaServerCanvas = document.getElementById('graficaCpu');
  responsive:true;
  maintainAspectRatio:false;
  const graficaServer = new Chart(graficaServerCanvas, {
    type: 'bar',
    data: {
      labels: ['Servidor'],
      datasets: [{
        label: 'CPU',
        // barThickness: 10,
        backgroundColor:['#58CCED'],
        data: [34],
        borderWidth: 1
      },{
        label: 'Memory',
        // barThickness: 10,
        backgroundColor:['#3895D3'],
        data: [25],
        borderWidth: 1
      },{
        label: 'Storage',
        // barThickness: 10,
        backgroundColor:['#1261A0'],
        data: [5],
        borderWidth: 1
      },{
        label: 'Network',
        // barThickness: 10,
        backgroundColor:['#072F5F'],
        data: [10],
        borderWidth: 1
      }]
    },
    options: {
      // Cambia las etiquetas superiores 
    plugins: {
      legend: {
        labels: {
          color: 'white' // Cambia el color del texto superior a blanco
        }
      }
    },
      scales: {
        x:{
            ticks:{
                color:'white'
            }
        },
        y: {
          beginAtZero: true,
          min:0,
          max:100,
          ticks:{
                color:'white'
            }
        }
      }
    }
  });

