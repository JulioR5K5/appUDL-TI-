// ======================== GRAFICA 1: Estado de los Equipos ========================

var options = {
  chart: {
    type: 'bar',
    height: 400
  },

  legend: { show: false },

  plotOptions: {
    bar: {
      horizontal: true,
      barHeight: '50%',
      distributed: true
    }
  },

  dataLabels: {
    enabled: true,
    formatter: function (_, opts) {
      return opts.w.globals.labels[opts.dataPointIndex];
    },
    style: {
      fontSize: '14px',
      fontWeight: 'bold'
    }
  },

  series: [{
    name: "Estado",
    data: [10, 15, 5, 3]
  }],

  xaxis: {
    categories: ['Prestados', 'Disponibles', 'Baja', 'Reparación'],
    labels: { show: true, style: { fontSize: '12px' } },
    tickAmount: 5,
    decimalsInFloat: 0
  },

  colors: ['#ff9800', '#43a047', '#000000', '#808080'],

  tooltip: {
    enabled: true,
    custom: function({ series, dataPointIndex, w }) {
      const label = w.globals.labels[dataPointIndex];
      const valor = series[0][dataPointIndex];
      return `
        <div style="padding:10px;">
          <div style="font-weight:bold; font-size:14px; margin-bottom:5px;">
            ${label}
          </div>
          <div style="font-size:13px;">
            ${valor}
          </div>
        </div>`;
    }
  }
};

var chart = new ApexCharts(document.querySelector("#graficasdeEquipos"), options);
chart.render();

function actualizarGrafica() {
  fetch('analisis.aspx/generarDatosParaGraficas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: '{}'
  })
    .then(r => r.json())
    .then(r => {
      const datos = JSON.parse(r.d || '{}');
      chart.updateSeries([{
        data: [
          datos.prestados || 0,
          datos.disponibles || 0,
          datos.baja || 0,
          datos.reparacion || 0
        ]
      }]);
    });
}

actualizarGrafica();






// ========================
// GRAFICA 2: ALUMNOS
// ========================

let chartAlumnos = null;
let datosGlobales = [];

// ========================
// CARGA INICIAL
// ========================
function cargarGraficaTopAlumnos() {
  fetch('analisis.aspx/alumnosConmasPrestamos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: '{}'
  })
    .then(r => r.json())
    .then(r => {
      const d = JSON.parse(r.d || '[]');
      datosGlobales = Array.isArray(d) ? d : [];
      renderizarGraficaAlumnos(datosGlobales);
    });
}

// ========================
// RENDER GRAFICA
// ========================
function renderizarGraficaAlumnos(datos) {
  if (!Array.isArray(datos)) return;

  if (chartAlumnos) {
    chartAlumnos.destroy();
    chartAlumnos = null;
  }

  const labelsEjeX = datos.map(a => a.matricula);
  const valores = datos.map(a => parseInt(a.total_prestamos) || 0);

  const options = {
    chart: {
      type: 'bar',
      height: 420,
      toolbar: { show: false }
    },

    legend: { show: false },

    plotOptions: {
      bar: {
        horizontal: false,
        distributed: true,
        columnWidth: '55%'
      }
    },

    dataLabels: {
      enabled: true
    },

    series: [{ data: valores }],

    xaxis: {
      categories: labelsEjeX
    },

    colors: ["#c20101", "#8a1919", "#da4d4d", "rgb(99, 27, 27)"],

    tooltip: {
      enabled: true,
      shared: false,
      intersect: true,
      custom: function ({ dataPointIndex }) {
        const alumno = datos[dataPointIndex];
        if (!alumno) return '';

        const detallesHtml = (alumno.detalles || [])
          .map(d => `Serie ${d.no_serie}: ${d.cantidad}`)
          .join('<br>');

        return `
          <div style="padding:10px;font-size:13px">
            <b>${alumno.nombre} (${alumno.matricula})</b><br>
            Préstamos: ${alumno.total_prestamos}<br>
            ${detallesHtml}
          </div>
        `;
      }
    }
  };

  chartAlumnos = new ApexCharts(
    document.querySelector("#graficaTopAlumnos"),
    options
  );

  chartAlumnos.render();
}

// ========================
// BUSCADOR POR TEXTO
// ========================
const buscadorAlumno = document.getElementById("buscadorAlumno");
if (buscadorAlumno) {
  buscadorAlumno.addEventListener("input", e => {
    const filtro = e.target.value.toLowerCase();

    const filtrados = datosGlobales.filter(a =>
      a.nombre.toLowerCase().includes(filtro) ||
      a.matricula.toLowerCase().includes(filtro)
    );

    renderizarGraficaAlumnos(filtrados);
  });
}

// ========================
// FILTRO POR FECHAS (CORREGIDO)
// ========================
const btnBuscar = document.getElementById("btnBuscarFiltro");
if (btnBuscar) {
  btnBuscar.addEventListener("click", e => {
    e.preventDefault();

    const fechaInicio = document.getElementById("fechaInicio").value;
    const fechaFin = document.getElementById("fechaFin").value;

    if (!fechaInicio || !fechaFin) return;

    fetch('analisis.aspx/alumnosConmasPrestamosFiltro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ fechaInicio, fechaFin })
    })
      .then(r => r.json())
      .then(r => {
        const d = JSON.parse(r.d || '[]');
        datosGlobales = Array.isArray(d) ? d : [];
        renderizarGraficaAlumnos(datosGlobales);
      });
  });
}

// ========================
// INIT
// ========================
cargarGraficaTopAlumnos();








// ========================
// GRAFICA 3: EQUIPOS MÁS PRESTADOS
// ========================

let chartEquipos = null;
let datosEquiposGlobal = [];

// ========================
// CARGA INICIAL
// ========================
function cargarGraficaEquiposMasPrestados() {
  fetch('analisis.aspx/equiposMasPrestados', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: '{}'
  })
    .then(r => r.json())
    .then(r => {
      const d = JSON.parse(r.d || '[]');
      datosEquiposGlobal = Array.isArray(d) ? d : [];
      renderizarGraficaEquipos(datosEquiposGlobal);
    });
}

// ========================
// RENDER GRAFICA
// ========================
function renderizarGraficaEquipos(datos) {
  if (!Array.isArray(datos)) return;

  if (chartEquipos) {
    chartEquipos.destroy();
    chartEquipos = null;
  }

  const equipos = datos.map(e => e.no_serie);
  const cantidades = datos.map(e => parseInt(e.cantidad) || 0);

  const optionsEquipos = {
    chart: {
      type: 'bar',
      height: 420,
      toolbar: { show: false }
    },

    legend: { show: false },

    plotOptions: {
      bar: {
        horizontal: false,
        distributed: true,
        columnWidth: '55%'
      }
    },

    dataLabels: {
      enabled: true
    },

    series: [{ data: cantidades }],

    xaxis: {
      categories: equipos
    },

    colors: ["#990000", "#6d0b00", "#bd3030ff"],

    tooltip: {
      enabled: true,
      shared: false,
      intersect: true,
      custom: function ({ dataPointIndex }) {
        const eq = datos[dataPointIndex];
        if (!eq) return '';

        return `
          <div style="padding:10px;font-size:13px">
            <b>Serie ${eq.no_serie}</b><br>
            Préstamos: ${eq.cantidad}
          </div>
        `;
      }
    }
  };

  chartEquipos = new ApexCharts(
    document.querySelector("#graficaEquiposMasPrestados"),
    optionsEquipos
  );

  chartEquipos.render();
}

// ========================
// FILTRO POR FECHAS
// ========================
const btnFiltroEquipos = document.getElementById("btnBuscarFiltroEquipos");
if (btnFiltroEquipos) {
  btnFiltroEquipos.addEventListener("click", e => {
    e.preventDefault();

    const fechaInicio = document.getElementById("fechaInicioEquipos").value;
    const fechaFin = document.getElementById("fechaFinEquipos").value;

    if (!fechaInicio || !fechaFin) return;

    fetch('analisis.aspx/equiposMasPrestadosFiltro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ fechaInicio, fechaFin })
    })
      .then(r => r.json())
      .then(r => {
        const d = JSON.parse(r.d || '[]');
        datosEquiposGlobal = Array.isArray(d) ? d : [];
        renderizarGraficaEquipos(datosEquiposGlobal);
      });
  });
}

// ========================
// BUSCADOR POR TEXTO
// ========================
const buscadorEquipo = document.getElementById("buscadorEquipo");
if (buscadorEquipo) {
  buscadorEquipo.addEventListener("input", e => {
    const texto = e.target.value.toLowerCase().trim();

    const filtrados = datosEquiposGlobal.filter(d =>
      d.no_serie && d.no_serie.toLowerCase().includes(texto)
    );

    renderizarGraficaEquipos(filtrados);
  });
}

// ========================
// INIT
// ========================
cargarGraficaEquiposMasPrestados();







// ========================
// GRAFICA 4: HORAS DE USO DE EQUIPOS
// ========================

let chartTiempoEquipos = null;
let datosTiempoGlobal = [];

// ========================
// FORMATEO TIEMPO
// ========================
function transformarTiempoReloj(totalSegundos) {
  if (totalSegundos < 60) return `${totalSegundos}S`;

  if (totalSegundos < 3600) {
    const m = Math.floor(totalSegundos / 60);
    const s = Math.floor(totalSegundos % 60);
    return `${m}MM ${s}S`;
  }

  if (totalSegundos < 86400) {
    const h = Math.floor(totalSegundos / 3600);
    const m = Math.floor((totalSegundos % 3600) / 60);
    return `${h}H ${m}MM`;
  }

  const dias = Math.floor(totalSegundos / 86400);
  const h = Math.floor((totalSegundos % 86400) / 3600);
  return `${dias}D ${h}H`;
}

// ========================
// RENDER GRAFICA
// ========================
function renderizarGraficaTiempoUso(datos) {
  if (!Array.isArray(datos)) return;

  if (chartTiempoEquipos) {
    chartTiempoEquipos.destroy();
    chartTiempoEquipos = null;
  }

  const equipos = datos.map(e => e.no_serie);
  const horas = datos.map(e => parseFloat(e.total_horas) || 0);
  const tiemposCompactos = datos.map(e =>
    transformarTiempoReloj(parseInt(e.total_segundos, 10) || 0)
  );

  const colores = datos.map(e => {
    const c = parseInt(e.ultimo_evento, 10);
    switch (c) {
      case 5: return "#990000";
      case 4: return "#b22222";
      case 3: return "#c94a4a";
      case 2: return "#8b1a1a";
      default: return "#bd3030ff";
    }
  });

  const options = {
    chart: {
      type: "bar",
      height: 420,
      toolbar: { show: false }
    },

    legend: { show: false },

    plotOptions: {
      bar: {
        horizontal: false,
        distributed: true,
        columnWidth: "55%"
      }
    },

    dataLabels: {
      enabled: true,
      formatter: (_, opts) => tiemposCompactos[opts.dataPointIndex],
      style: { fontSize: "12px", fontWeight: "bold" }
    },

    series: [{
      name: "Horas de uso",
      data: horas
    }],

    xaxis: {
      categories: equipos
    },

    colors: colores,

    tooltip: {
      enabled: true,
      shared: false,
      intersect: true,
      custom: function ({ dataPointIndex }) {
        const e = datos[dataPointIndex];
        if (!e) return "";

        const alumnosHtml = (e.alumnos || [])
          .map(a => {
            const nombre = a.nombre.split(" ").slice(0, 2).join(" ");
            const t = transformarTiempoReloj(parseInt(a.segundos, 10) || 0);
            return `${nombre}: ${t}`;
          })
          .join("<br>");

        return `
          <div style="padding:10px;font-size:13px">
            <b>Serie ${e.no_serie}</b><br>
            Tiempo total: ${e.tiempo_formateado}<br>
            Horas totales: ${e.total_horas}<br><br>
            ${alumnosHtml}
          </div>
        `;
      }
    }
  };

  chartTiempoEquipos = new ApexCharts(
    document.querySelector("#tiempodeUsodeEquipos"),
    options
  );

  chartTiempoEquipos.render();
}

// ========================
// CARGA INICIAL
// ========================
function cargarGraficaTiempoUsoEquipos() {
  fetch("analisis.aspx/tiempoUsoEquipos", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: "{}"
  })
    .then(r => r.json())
    .then(r => {
      const d = typeof r.d === "string" ? JSON.parse(r.d) : r.d;
      datosTiempoGlobal = Array.isArray(d) ? d : [];
      renderizarGraficaTiempoUso(datosTiempoGlobal.slice(0, 7));
    });
}

cargarGraficaTiempoUsoEquipos();

// ========================
// FILTRO POR FECHAS + EQUIPO
// ========================
const btnBuscarTiempo = document.getElementById("btnBuscarTiempoEquipos");
if (btnBuscarTiempo) {
  btnBuscarTiempo.addEventListener("click", e => {
    e.preventDefault();

    const equipoFiltro = document.getElementById("buscadorTiempoEquipo").value.trim();
    const fechaInicio = document.getElementById("fechaInicioTiempo").value;
    const fechaFin = document.getElementById("fechaFinTiempo").value;

    if (!fechaInicio || !fechaFin) return;

    fetch("analisis.aspx/tiempoUsoEquiposFiltrado", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        equipoFiltro: equipoFiltro,
        fechaInicio: fechaInicio,
        fechaFin: fechaFin
      })
    })
      .then(r => r.json())
      .then(r => {
        const d = typeof r.d === "string" ? JSON.parse(r.d) : r.d;
        datosTiempoGlobal = Array.isArray(d) ? d : [];
        renderizarGraficaTiempoUso(datosTiempoGlobal.slice(0, 7));
      });
  });
}

// ========================
// BUSCADOR TEXTO (LOCAL)
// ========================
const buscadorTiempo = document.getElementById("buscadorTiempoEquipo");
if (buscadorTiempo) {
  buscadorTiempo.addEventListener("input", e => {
    const txt = e.target.value.toLowerCase().trim();

    const filtrados = datosTiempoGlobal.filter(d =>
      d.no_serie && d.no_serie.toLowerCase().includes(txt)
    );

    renderizarGraficaTiempoUso(filtrados.slice(0, 7));
  });
}
