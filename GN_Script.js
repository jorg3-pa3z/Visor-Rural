const padronInput = document.getElementById("padronInput");
const departamentoSelect = document.getElementById("departamentos");
const btnBuscar = document.getElementById("btnBuscar");
// prettier-ignore
const coneatColors = {
  // 0x series
  "03.10": "#7bfe00",
  "03.11": "#ff638b",
  "03.2": "#847fba",
  "03.3": "#ffbee8",
  "03.40": "#87cffe",
  "03.41": "#c09671",
  "03.51": "#b3a69d",
  "03.52": "#a3adff",
  "03.6": "#49d685",

  // 07 series
  "07.1": "#5a7383",
  "07.2": "#d22b7a",

  // 09 series
  "09.1": "#ff6900",
  "09.2": "#edfea5",
  "09.3": "#9c9c9c",
  "09.4": "#746fc0",
  "09.5": "#c09b43",

  // 1.x series
  "1.10a": "#edfea5",
  "1.10b": "#746fc0",
  "1.11a": "#c09671",
  "1.11b": "#aaff00",
  "1.12": "#feb676",
  "1.20": "#9ebcc4",
  "1.21": "#fea869",
  "1.22": "#847fba",
  "1.23": "#fe96fe",
  "1.24": "#49f285",
  "1.25": "#c4668f",

  // 10.x series
  "10.1": "#c4668f",
  "10.10": "#9fd8b3",
  "10.11": "#b37b69",
  "10.12": "#dc686d",
  "10.13": "#9c9c9c",
  "10.14": "#c0cc43",
  "10.15": "#5c8914",
  "10.16": "#dc686d",
  "10.2": "#17bcc4",
  "10.3": "#87cffe",
  "10.4": "#febdfe",
  "10.5": "#49d485",
  "10.6a": "#7fa6d5",
  "10.6b": "#87cffe",
  "10.7": "#f3898b",
  "10.8a": "#c4b676",
  "10.8b": "#b37b9d",
  "10.9": "#d258dc",

  // 11.x series
  "11.1": "#dc686d",
  "11.10": "#00e04d",
  "11.2": "#17bc54",
  "11.3": "#fea869",
  "11.4": "#845c59",
  "11.5": "#fedbfe",
  "11.6": "#28803c",
  "11.7": "#b3b07b",
  "11.8": "#f3898b",
  "11.9": "#d258dc",

  // 12.x series
  "12.10": "#28803c",
  "12.11": "#dc686d",
  "12.12": "#17bcc4",
  "12.13": "#ad8236",
  "12.20": "#4e4e4e",
  "12.21": "#4da6d5",
  "12.22": "#00a7c7",

  // 13.x series
  "13.1": "#0069b0",
  "13.2": "#5a7383",
  "13.31": "#b3b07b",
  "13.32": "#f3898b",
  "13.4": "#b6a6d5",
  "13.5": "#00a7c7",

  // 2.x series
  "2.10": "#847fba",
  "2.11a": "#feb676",
  "2.11b": "#9fd8b3",
  "2.12": "#b3b07b",
  "2.13": "#7bfecd",
  "2.14": "#5a7383",
  "2.20": "#fea869",
  "2.21": "#fedbfe",
  "2.22": "#b3c47b",

  // 3.x series
  "3.10": "#00a7c7",
  "3.11": "#c0c471",
  "3.12": "#feb676",
  "3.13": "#9fd8b3",
  "3.14": "#b3429d",
  "3.15": "#00a7c7",
  "3.2": "#9fff8c",
  "3.30": "#c0b571",
  "3.31": "#00ffb3",
  "3.40": "#746fc0",
  "3.41": "#b37b4a",
  "3.50": "#7bfecd",
  "3.51": "#ff69d9",
  "3.52": "#d258dc",
  "3.53": "#b6a696",
  "3.54": "#b3c47b",

  // 4.x series
  "4.1": "#00e04d",
  "4.2": "#9c9c9c",

  // 5.x series
  "5.01a": "#86a9ce",
  "5.01b": "#00e04d",
  "5.01c": "#edfea5",
  "5.02a": "#746fc0",
  "5.02b": "#c0c443",
  "5.3": "#c09b43",
  "5.4": "#28803c",
  "5.5": "#85686d",

  // 6.x series
  "6.1/1": "#9c9c9c",
  "6.1/2": "#a900e6",
  "6.1/3": "#c09b43",
  "6.10a": "#c09b43",
  "6.10b": "#7f803c",
  "6.11": "#87cffe",
  "6.12": "#c07845",
  "6.13": "#00a7c7",
  "6.14": "#b37b9d",
  "6.15": "#86a9ce",
  "6.16": "#00e04d",
  "6.17": "#edfea5",
  "6.2": "#dc686d",
  "6.3": "#17bcc4",
  "6.4": "#967336",
  "6.5": "#847fba",
  "6.6": "#fedbfe",
  "6.7": "#49ba85",
  "6.8": "#7bfe85",
  "6.9": "#f3898b",

  // 7.x series
  "7.1": "#fedbfe",
  "7.2": "#28803c",
  "7.31": "#17bcc4",
  "7.32": "#847fba",
  "7.33": "#49d48a",
  "7.41": "#9c9c9c",
  "7.42": "#74a6c0",

  // 8.x series
  "8.02a": "#fefffe",
  "8.02b": "#b3b07b",
  "8.1": "#b3b07b",
  "8.10": "#000078",
  "8.11": "#c09671",
  "8.12": "#9fff7f",
  "8.13": "#14a6ce",
  "8.14": "#edfea5",
  "8.15": "#9c9c9c",
  "8.16": "#746fc0",
  "8.3": "#1c7383",
  "8.4": "#d258dc",
  "8.5": "#ff52ff",
  "8.6": "#87cffe",
  "8.7": "#c09b43",
  "8.8": "#b37b9d",
  "8.9": "#00e04d",

  // 9.x series
  "9.1": "#7bfecd",
  "9.2": "#f3898b",
  "9.3": "#5a7383",
  "9.41": "#bdb043",
  "9.42": "#28803c",
  "9.5": "#d258dc",
  "9.6": "#b6a6d5",
  "9.7": "#ff00c5",
  "9.8": "#879cfe",
  "9.9": "#c0be71",

  // Special prefixes B/D/G/S
  "B03.1": "#9fd8b3",
  "D10.1": "#175478",
  "D10.2": "#fe78b5",
  "D10.3": "#847fba",
  "G03.10": "#746fc0",
  "G03.11": "#28963c",
  "G03.21": "#28803c",
  "G03.22": "#dc686d",
  "G03.3": "#7bff00",
  "G10.1": "#b6a6d5",
  "G10.10": "#d258dc",
  "G10.2": "#00a7c7",
  "G10.3": "#87cffe",
  "G10.4": "#c09671",
  "G10.5": "#898944",
  "G10.6a": "#7878fa",
  "G10.6b": "#00e04d",
  "G10.7": "#75a9ce",
  "G10.8": "#edfea5",
  "G10.9": "#9c9c9c",
  "S09.10": "#edfea5",
  "S09.11": "#bd879c",
  "S09.20": "#c9473b",
  "S09.21": "#17bcc4",
  "S09.22": "#fecf69",
  "S10.10": "#847fba",
  "S10.11": "#49ba85",
  "S10.12": "#7bfea8",
  "S10.13": "#f342a1",
  "S10.20": "#9c9c9c",
  "S10.21": "#c09b43",
};

// prettier-ignore
const CONEAT_INDICES = {
  "1.10a": 70,
  "1.10b": 30,
  "1.11a": 66,
  "1.11b": 40,
  "1.12": 61,
  "1.20": 79,
  "1.21": 86,
  "1.22": 88,
  "1.23": 83,
  "1.24": 26,
  "1.25": 74,
  "2.10": 9,
  "2.11a": 53,
  "2.11b": 26,
  "2.12": 83,
  "2.13": 92,
  "2.14": 61,
  "2.20": 74,
  "2.21": 105,
  "2.22": 201,
  "3.10": 0,
  "3.11": 0,
  "3.12": 5,
  "3.13": 5,
  "3.14": 26,
  "3.15": 35,
  "3.2": 39,
  "3.30": 18,
  "3.31": 53,
  "3.40": 66,
  "3.41": 86,
  "3.50": 13,
  "3.51": 35,
  "3.52": 83,
  "3.53": 70,
  "3.54": 105,
  "03.10": 9,
  "03.11": 5,
  "03.2": 131,
  "03.3": 96,
  "03.40": 96,
  "03.41": 158,
  "03.51": 175,
  "03.52": 53,
  "03.6": 18,
  "B03.1": 158,
  "G03.10": 18,
  "G03.11": 70,
  "G03.21": 83,
  "G03.22": 22,
  "G03.3": 96,
  "4.1": 79,
  "4.2": 61,
  "5.01a": 5,
  "5.01b": 61,
  "5.01c": 53,
  "5.02a": 74,
  "5.02b": 88,
  "5.3": 127,
  "5.4": 114,
  "5.5": 158,
  "6.1/1": 79,
  "6.1/2": 92,
  "6.1/3": 83,
  "6.2": 66,
  "6.3": 109,
  "6.4": 127,
  "6.5": 88,
  "6.6": 86,
  "6.7": 74,
  "6.8": 123,
  "6.9": 158,
  "6.10a": 130,
  "6.10b": 96,
  "6.11": 61,
  "6.12": 85,
  "6.13": 144,
  "6.14": 70,
  "6.15": 140,
  "6.16": 158,
  "6.17": 114,
  "7.1": 31,
  "7.2": 61,
  "7.31": 66,
  "7.32": 88,
  "7.33": 92,
  "7.41": 57,
  "7.42": 53,
  "07.1": 4,
  "07.2": 0,
  "8.1": 70,
  "8.02a": 57,
  "8.02b": 31,
  "8.3": 61,
  "8.4": 84,
  "8.5": 105,
  "8.6": 105,
  "8.7": 101,
  "8.8": 74,
  "8.9": 109,
  "8.10": 94,
  "8.11": 92,
  "8.12": 66,
  "8.13": 101,
  "8.14": 96,
  "8.15": 42,
  "8.16": 71,
  "9.1": 61,
  "9.2": 74,
  "9.3": 88,
  "9.41": 88,
  "9.42": 35,
  "9.5": 114,
  "9.6": 101,
  "9.7": 44,
  "9.8": 31,
  "9.9": 83,
  "09.1": 66,
  "09.2": 26,
  "09.3": 74,
  "09.4": 57,
  "09.5": 61,
  "S09.10": 18,
  "S09.11": 39,
  "S09.20": 44,
  "S09.21": 61,
  "S09.22": 66,
  "10.1": 219,
  "10.2": 166,
  "10.3": 140,
  "10.4": 118,
  "10.5": 236,
  "10.6a": 206,
  "10.6b": 131,
  "10.7": 131,
  "10.8a": 105,
  "10.8b": 184,
  "10.9": 149,
  "10.10": 44,
  "10.11": 210,
  "10.12": 193,
  "10.13": 109,
  "10.14": 88,
  "10.15": 131,
  "10.16": 206,
  "D10.1": 144,
  "D10.2": 88,
  "D10.3": 92,
  "G10.1": 74,
  "G10.2": 142,
  "G10.3": 105,
  "G10.4": 118,
  "G10.5": 88,
  "G10.6a": 140,
  "G10.6b": 114,
  "G10.7": 96,
  "G10.8": 70,
  "G10.9": 114,
  "G10.10": 92,
  "S10.10": 105,
  "S10.11": 79,
  "S10.12": 140,
  "S10.13": 193,
  "S10.20": 88,
  "S10.21": 118,
  "11.1": 114,
  "11.2": 166,
  "11.3": 149,
  "11.4": 214,
  "11.5": 228,
  "11.6": 263,
  "11.7": 193,
  "11.8": 201,
  "11.9": 201,
  "11.10": 114,
  "12.10": 109,
  "12.11": 162,
  "12.12": 149,
  "12.13": 158,
  "12.20": 118,
  "12.21": 153,
  "12.22": 151,
  "13.1": 79,
  "13.2": 175,
  "13.31": 123,
  "13.32": 149,
  "13.4": 166,
  "13.5": 72
};

function validarBotonBuscar() {
  const padronValido = padronInput.value.trim() !== "";
  const deptoValido = departamentoSelect.value !== "";
  btnBuscar.disabled = !(padronValido && deptoValido);
}

// Escuchar cambios en ambos campos
padronInput.addEventListener("input", validarBotonBuscar);
departamentoSelect.addEventListener("change", validarBotonBuscar);

// Validación inicial (por si el navegador autocompleta)
validarBotonBuscar();

/* ============================================================
        HISTORIAL DE PADRONES BUSCADOS (últimos 10)
        ============================================================ */
const MAX_HISTORIAL = 10;
//const STORAGE_KEY = 'historialPadrones';
let historialPadrones = [];
let pdfURL = null;

function agregarAlHistorial(padron, cod_depto) {
  const p = [String(padron).trim(), cod_depto];
  if (!p) return;
  historialPadrones = historialPadrones.filter((x) => x[0] !== p[0]);
  historialPadrones.unshift(p);
  if (historialPadrones.length > MAX_HISTORIAL) {
    historialPadrones = historialPadrones.slice(0, MAX_HISTORIAL);
  }
  renderizarHistorial();
}

function obtenerHistorial() {
  return historialPadrones;
}

function limpiarHistorial() {
  map.remove();
  map = null;
  inicializarMapa();
  map.setView(fallbackCoords, 11);
  historialPadrones = [];
  renderizarHistorial();

  const card = document.getElementById("infoCard");
  card.classList.add("hidden");

  document.getElementById("btn-start").classList.add("hidden");
}

/**
 * Dibuja los botones del historial en el contenedor.
 */
function renderizarHistorial() {
  const contenedor = document.getElementById("historialPadrones");
  if (!contenedor) return;

  const historial = obtenerHistorial();

  // Limpiar contenedor
  contenedor.innerHTML = "";

  // Si está vacío, no mostrar nada (o un mensaje sutil)
  if (historial.length === 0) {
    return;
  }

  // Etiqueta opcional
  const etiqueta = document.createElement("span");
  etiqueta.className =
    "text-[10px] uppercase tracking-wider text-slate-500 font-semibold mr-1";
  etiqueta.textContent = "Recientes:";
  contenedor.appendChild(etiqueta);

  // Crear un botón por cada padrón
  historial.forEach((padron) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = padron[0];
    btn.dataset.padron = padron[0];
    btn.dataset.depto = padron[1];

    // Clases Tailwind coherentes con el tema
    btn.className =
      "text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2.5 py-1.5 rounded font-medium transition text-emerald-300 shadow";

    // Al hacer click: ejecutar buscarPadron con el número
    btn.addEventListener("click", () => {
      document.getElementById("padronInput").value = padron[0];
      document.getElementById("departamentos").value = padron[1];
      buscarPadron(padron[0], padron[1]);
    });

    contenedor.appendChild(btn);
  });

  const btnLimpiar = document.createElement("button");
  btnLimpiar.type = "button";
  btnLimpiar.textContent = "Limpiar Historial";
  btnLimpiar.className =
    "bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:hover:bg-slate-600 text-white text-xs font-semibold px-4 py-1.5 rounded transition shadow";
  btnLimpiar.addEventListener("click", () => {
    limpiarHistorial();
  });

  contenedor.appendChild(btnLimpiar);
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarHistorial();
});

async function obtenerCoordenadas(numero_padron, codigo_depto) {
  const inputVal = document.getElementById("padronInput").value.trim();
  const codDepto = document.getElementById("departamentos").value;

  if (!inputVal) {
    showAlert(
      "Padrón no encontrado. Ingrese un número válido como 6964, 6966, 6967 o 6968",
    );
    return;
  }

  const url =
    "https://web.snig.gub.uy/arcgisserver/rest/services/Uruguay/SNIG_Catastro/MapServer/0/query?f=json&where=codDepto%20%3D%20%27" +
    codDepto +
    "%27%20AND%20NroPadron%20%3D%20" +
    numero_padron +
    "%20AND%20SUBSTRING(Codigo%2C%202%2C%202)%20%3D%20%27ZZ%27&returnGeometry=true&spatialRel=esriSpatialRelIntersects&outFields=codDepto%2CDeptoPadron%2CCodigo%2CNroPadron%2CcodLocCat%2COBJECTID%2Ctipo&outSR=32721";

  try {
    const response = await fetch(url, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();

    // Validar que existan features y geometría
    if (!data.features || data.features.length === 0) {
      showAlert("El padrón ingresado no existe.");
    }

    // Extraer el array de coordenadas del atributo rings
    // rings es un array de anillos (polígonos con posibles huecos), cada anillo es un array de pares [x, y]
    //const rings = data.features[0].geometry.rings;
    const rings = data;

    console.log("Array de coordenadas (rings):", rings);
    console.log("Cantidad de anillos: ", rings.length);
    return rings;
  } catch (error) {
    console.error("Error al obtener las coordenadas:", error);
    return null;
  }
}

async function obtenerArea(numero_padron, codigo_depto) {
  const url =
    "https://dgrn.mgap.gub.uy/arcgis/rest/services/CONEAT/IndicesConeat/MapServer/0/query?f=json&where=ID2%3D%27" +
    codigo_depto +
    "-" +
    numero_padron +
    "%27%20&returnGeometry=true&spatialRel=esriSpatialRelIntersects&outFields=*&outSR=102100";

  try {
    const response = await fetch(url, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const area = await response.json();

    // Validar que existan features
    if (!area.features || area.features.length === 0) {
      //showAlert("Indice de productividad no encontrado.");
      return null;
    }

    return area.features[0].attributes;
  } catch (error) {
    console.error("Error al obtener el area:", error);
    return null;
  }
}

async function obtenerArea2(numero_padron, codigo_depto) {
  const numDepto = codigo_depto;

  const params = new URLSearchParams({
    f: "json",
    where: `NUMDEPTO = ${numDepto} AND NUMPAD = ${numero_padron}`,
    returnGeometry: "false",
    spatialRel: "esriSpatialRelIntersects",
    outFields: "*",
  });

  //Llamas al proxy en TU dominio HTTPS, no a Catastro
  const url = `proxy_catastro.php?${params.toString()}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

    const data = await response.json();
    if (!data.features || data.features.length === 0) return null;

    return data.features[0].attributes;
  } catch (error) {
    console.error("Error al obtener el área (Catastro):", error);
    return null;
  }
}

async function obtenerJOBID(numero_padron, codigo_depto) {
  const url =
    "https://dgrn.mgap.gub.uy/arcgis/rest/services/CONEAT/gpCroquisParcelas/GPServer/CroquisParcelas/submitJob?f=json&Padrones=" +
    codigo_depto +
    "-" +
    numero_padron;

  try {
    const response = await fetch(url, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const jobid = await response.json();

    // Validar que existan features
    if (!jobid) {
      //showAlert("Indice de productividad no encontrado.");
      return null;
    }

    return jobid.jobId;
  } catch (error) {
    console.error("Error al obtener el JOB Id:", error);
    return null;
  }
}

async function obtenerURLConeat(jobId) {
  const url =
    "https://dgrn.mgap.gub.uy/arcgis/rest/services/CONEAT/gpCroquisParcelas/GPServer/CroquisParcelas/jobs/" +
    jobId +
    "/results/Croquis?f=json&returnType=data";

  try {
    const response = await fetch(url, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const pdfConeat = await response.json();

    // Validar que existan features
    if (!pdfConeat || !pdfConeat.value) {
      //showAlert("Indice de productividad no encontrado.");
      return null;
    }

    return pdfConeat.value.url;
  } catch (error) {
    console.error("Error al obtener el JOB Id:", error);
    return null;
  }
}

function buscarPadron(numero_padron, codigo_depto) {
  cerrarCard();
  currentAttributes = null;
  currentAttributesCatastro = null;
  // Uso
  obtenerCoordenadas(numero_padron, codigo_depto).then((rings) => {
    let padronPoligono = [];
    let suelosPoligono = null;

    if (rings) {
      const anillosPadron = rings.features[0].geometry.rings;
      // Estado de carga
      const ctrlBuscar = document.getElementById("btnBuscar");
      ctrlBuscar.disabled = true;
      mostrarSpinnerBuscar();

      try {
        const rings_len = anillosPadron.length;

        for (var i = 0; i < rings_len; i++) {
          currentPolygonLatLngs = anillosPadron[i].map((coord) => {
            const converted = utmToLatLon(coord[0], coord[1], 21, true);
            return [converted[0], converted[1]];
          });

          currentPolygonLayer = L.polygon(currentPolygonLatLngs, {
            color: "#34d399",
            weight: 3,
            fillColor: "#10b981",
            fillOpacity: 0.0,
          }).addTo(map);

          padronPoligono.push(currentPolygonLayer.toGeoJSON());
        }

        map.fitBounds(currentPolygonLayer.getBounds(), { padding: [50, 50] });

        obtenerArea(numero_padron, codigo_depto).then((area) => {
          currentAttributes = area;

          if (area === null) {
            // Sin resultados en CONEAT → consultar Catastro
            const control_deptos = document.getElementById("departamentos");
            const numero_Depto =
              control_deptos.options[control_deptos.selectedIndex].attributes[
                "data-code"
              ].value;

            obtenerArea2(numero_padron, numero_Depto).then(
              (attributesArray) => {
                currentAttributesCatastro = attributesArray;

                actualizarCardConDistancias();
                agregarAlHistorial(numero_padron, codigo_depto);

                const ctrlBuscar = document.getElementById("btnBuscar");
                ocultarSpinnerBuscar();
                ctrlBuscar.disabled = false;

                //const ctrlPDF = document.getElementById("btnGenerandoPDF");
                //ctrlPDF.disabled = true;
                mostrarSpinnerPDF();

                console.log("Attributes Catastro:", attributesArray);
                continuarFlujo(numero_padron, codigo_depto);
              },
            );
          } else {
            actualizarCardConDistancias();
            agregarAlHistorial(numero_padron, codigo_depto);

            const ctrlBuscar = document.getElementById("btnBuscar");
            ocultarSpinnerBuscar();
            ctrlBuscar.disabled = false;

            //const ctrlPDF = document.getElementById("btnGenerandoPDF");
            //ctrlPDF.disabled = true;
            mostrarSpinnerPDF();

            // CONEAT devolvió datos → flujo normal
            continuarFlujo(numero_padron, codigo_depto);
          }
        });

        obtenerSuelos(anillosPadron).then((anillos_suelos) => {
          const features_suelos = anillos_suelos;

          try {
            // 2. Definir dos polígonos (formato GeoJSON: [longitud, latitud])
            const poly_padron = [];
            for (var p = 0; p < padronPoligono.length; p++) {
              const poly1 = turf.polygon([
                padronPoligono[p].geometry.coordinates[0],
              ]);

              poly_padron.push(poly1);
            }

            const area_padron = turf.area(turf.featureCollection(poly_padron));
            const features_suelos_len = features_suelos.length;
            // Acumulador de áreas por grupo SC
            const areaByGroup = {};
            // Convertir áreas a porcentajes
            const percentages = {};

            for (var i = 0; i < features_suelos_len; i++) {
              const suelos = features_suelos[i].geometry.rings;
              const suelos_len = suelos.length;
              const grupo_suelo = features_suelos[i].attributes.SC;

              for (var j = 0; j < suelos_len; j++) {
                currentPolygonLatLngs = suelos[j].map((coord) => {
                  const converted = utmToLatLon(coord[0], coord[1], 21, true);
                  return [converted[0], converted[1]];
                });

                currentPolygonLayer = L.polygon(currentPolygonLatLngs, {
                  color: "#fff", // borde
                  fillColor: "#fff", // relleno
                  fillOpacity: 0.09,
                  weight: 0.5,
                  dashArray: "4, 4", // borde discontinuo
                }).addTo(map);

                //const sc_suelo = `Grupo: <b>${grupo_suelo}</b>`;
                //currentPolygonLayer.bindTooltip(sc_suelo);

                suelosPoligono = currentPolygonLayer.toGeoJSON();

                const poly2 = turf.polygon([
                  suelosPoligono.geometry.coordinates[0],
                ]);

                let intersection = null;

                for (var p2 = 0; p2 < poly_padron.length; p2++) {
                  // 3. Calcular la intersección
                  intersection = turf.intersect(
                    turf.featureCollection([poly_padron[p2], poly2]),
                  );

                  if (intersection) {
                    const poligono_suelo = L.geoJSON(intersection, {
                      style: {
                        color: coneatColors[grupo_suelo], // borde
                        fillColor: coneatColors[grupo_suelo], // relleno
                        weight: 2,
                        fillOpacity: 0.8,
                      },
                    }).addTo(map);

                    poligono_suelo.bindTooltip(grupo_suelo, {
                      permanent: false,
                      direction: "center",
                      className:
                        "bg-transparent border-0 text-slate-900 font-bold text-[10px]",
                    });

                    const intersectionArea = turf.area(intersection);
                    areaByGroup[grupo_suelo] =
                      (areaByGroup[grupo_suelo] || 0) + intersectionArea;

                    for (const [sc, area] of Object.entries(areaByGroup)) {
                      percentages[sc] = (area / area_padron) * 100;
                    }
                  }
                }
              }
            }

            // Ordenar de mayor a menor porcentaje
            const detalles_suelos_ordenado = Object.entries(percentages)
              .sort((a, b) => b[1] - a[1])
              .map(([sc, pct]) => ({
                grupo: sc,
                indice: CONEAT_INDICES[sc],
                porcentaje: Number(pct.toFixed(2)),
              }));

            renderTablaSuelos(detalles_suelos_ordenado);

            console.log(detalles_suelos_ordenado);
          } catch (errorSuelos) {
            console.log("Error al obtener suelos: ", errorSuelos);
          }
        });
      } catch (error) {
        console.error("Error al buscar padrón:", error);
        showAlert("Ocurrió un error al procesar la geometría del padrón.");
      }

      document.getElementById("btn-start").classList.remove("hidden");
    }
  });
}

function continuarFlujo(numero_padron, codigo_depto) {
  mostrarSpinnerPDF();
  const ctrlGenerarPDF = document.getElementById("btnGenerarPDF");
  ctrlGenerarPDF.classList.add("hidden");

  obtenerJOBID(numero_padron, codigo_depto).then((jobId) => {
    setTimeout(function () {
      obtenerURLConeat(jobId).then((url) => {
        pdfURL = url;
        if (pdfURL) {
          const PDFButton = document.getElementById("btnPDF");
          PDFButton.href = pdfURL;
          PDFButton.classList.remove("hidden");

          const ctrlGenerarPDF = document.getElementById("btnGenerarPDF");
          ctrlGenerarPDF.classList.add("hidden");
        } else {
          const ctrlGenerarPDF = document.getElementById("btnGenerarPDF");
          ctrlGenerarPDF.classList.remove("hidden");
        }

        ocultarSpinnerPDF();

        const toggle = document.getElementById("toggleSuelos");
        const knob = document.getElementById("toggleSuelosKnob");
        toggle.addEventListener("click", () => {
          const isOn = toggle.getAttribute("aria-checked") === "true";
          toggle.setAttribute("aria-checked", String(!isOn));
          toggle.classList.toggle("bg-emerald-500", !isOn);
          toggle.classList.toggle("bg-slate-700", isOn);
          knob.classList.toggle("translate-x-[18px]", !isOn);
          knob.classList.toggle("translate-x-0.5", isOn);

          document.getElementById("tblSuelos").classList.toggle("hidden");
          // aquí podés mostrar/ocultar la tabla o disparar el cálculo de suelos
        });
      });
    }, 3000);
  });
}

let currentPolygonLayer = null;
let userMarker = null;
let fallbackMarker = null;
let userLocationCoords = null;
let currentAttributes = null;
let currentAttributesCatastro = null;
let currentPolygonLatLngs = null;
let fallbackCoords = null;
let map = null;

inicializarMapa();

function inicializarMapa() {
  // Initialize map centered around Uruguay
  map = L.map("map").setView([-30.5, -57.0], 11);

  // Add Esri World Imagery Satellite Tile Layer
  L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution:
        "Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community",
      detectRetina: true,
    },
  ).addTo(map);

  currentPolygonLayer = null;
  userMarker = null;
  fallbackMarker = null;
  userLocationCoords = null;
  currentAttributes = null;
  currentAttributesCatastro = null;
  currentPolygonLatLngs = null;

  // Default fallback location requested
  fallbackCoords = [-30.4042769, -56.4730174];

  // Add fallback marker initially
  fallbackMarker = L.marker(fallbackCoords, {
    title: "Ubicación por defecto",
  })
    .addTo(map)
    .bindPopup("<b>Ubicación por defecto</b><br>-30.4042769, -56.4730174");
}

function utmToLatLon(easting, northing, zone = 21, southernHemisphere = true) {
  const a = 6378137.0;
  const eccSquared = 0.00669437999014;
  const k0 = 0.9996;

  const e1 = (1 - Math.sqrt(1 - eccSquared)) / (1 + Math.sqrt(1 - eccSquared));

  let x = easting - 500000.0;
  let y = northing;
  if (southernHemisphere) {
    y -= 10000000.0;
  }

  const M = y / k0;
  const mu =
    M /
    (a *
      (1 -
        eccSquared / 4 -
        (3 * eccSquared * eccSquared) / 64 -
        (5 * eccSquared * eccSquared * eccSquared) / 256));

  const phi1Rad =
    mu +
    ((3 * e1) / 2 - (27 * e1 * e1 * e1) / 32) * Math.sin(2 * mu) +
    ((21 * e1 * e1) / 16 - (55 * e1 * e1 * e1 * e1) / 32) * Math.sin(4 * mu) +
    ((151 * e1 * e1 * e1) / 96) * Math.sin(6 * mu);

  const N1 =
    a / Math.sqrt(1 - eccSquared * Math.sin(phi1Rad) * Math.sin(phi1Rad));
  const T1 = Math.tan(phi1Rad) * Math.tan(phi1Rad);
  const C1 =
    (eccSquared * Math.cos(phi1Rad) * Math.cos(phi1Rad)) / (1 - eccSquared);
  const R1 =
    (a * (1 - eccSquared)) /
    Math.pow(1 - eccSquared * Math.sin(phi1Rad) * Math.sin(phi1Rad), 1.5);
  const D = x / (N1 * k0);

  const latRad =
    phi1Rad -
    ((N1 * Math.tan(phi1Rad)) / R1) *
      ((D * D) / 2 -
        ((5 + 3 * T1 + 10 * C1 - 4 * C1 * C1 - 9 * eccSquared) *
          D *
          D *
          D *
          D) /
          24 +
        ((61 +
          90 * T1 +
          298 * C1 +
          45 * T1 * T1 -
          252 * eccSquared -
          3 * C1 * C1) *
          D *
          D *
          D *
          D *
          D *
          D) /
          720);

  const lonRad =
    (D -
      ((1 + 2 * T1 + C1) * D * D * D) / 6 +
      ((5 - 2 * C1 + 28 * T1 - 3 * C1 * C1 + 8 * eccSquared + 24 * T1 * T1) *
        D *
        D *
        D *
        D *
        D) /
        120) /
    Math.cos(phi1Rad);

  const centralMeridian = ((zone * 6 - 183) * Math.PI) / 180;
  const lonRadFinal = centralMeridian + lonRad;

  return [(latRad * 180) / Math.PI, (lonRadFinal * 180) / Math.PI];
}

function calcularDistanciaMinima(puntoLatLon, latLngsPolygon) {
  let minDistance = Infinity;
  const p1 = L.latLng(puntoLatLon[0], puntoLatLon[1]);

  latLngsPolygon.forEach((coord) => {
    const p2 = L.latLng(coord[0], coord[1]);
    const dist = p1.distanceTo(p2); // distance in meters
    if (dist < minDistance) {
      minDistance = dist;
    }
  });
  return Math.round(minDistance);
}

function obtenerUbicacionActual() {
  if (!navigator.geolocation) {
    showAlert("Su navegador no soporta geolocalización.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      userLocationCoords = [lat, lon];

      if (userMarker) {
        map.removeLayer(userMarker);
      }

      userMarker = L.marker([lat, lon], {
        title: "Mi Ubicación GPS",
      })
        .addTo(map)
        .bindPopup("<b>Tu ubicación GPS actual</b>")
        .openPopup();

      map.setView([lat, lon], 13);
      actualizarCardConDistancias();
    },
    (error) => {
      console.warn(
        "No se pudo obtener la ubicación GPS, usando fallback:",
        error,
      );
      showAlert(
        "No se pudo obtener la ubicación GPS en tiempo real. Posicionando en la ubicación por defecto.",
      );
      userLocationCoords = fallbackCoords;
      map.setView(fallbackCoords, 12);
      actualizarCardConDistancias();
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
  );
}

function seleccionarPadron(padronNum, codigo_depto) {
  document.getElementById("padronInput").value = padronNum;
  buscarPadron(padronNum, codigo_depto);
}

function actualizarCardConDistancias() {
  //if (!currentAttributes || !currentPolygonLatLngs) return;

  const card = document.getElementById("infoCard");
  const title = document.getElementById("cardTitle");
  const content = document.getElementById("cardContent");

  const padron_value = document.getElementById("padronInput").value;
  const depto_control = document.getElementById("departamentos");
  const depto_text = depto_control.options[depto_control.selectedIndex].text;
  const numero_padron = document.getElementById("padronInput").value;
  const codigo_depto = document.getElementById("departamentos").value;

  title.innerText = `Padrón N° ${padron_value}`;

  // Calculate distance from default fallback location
  const distanciaFallback = calcularDistanciaMinima(
    fallbackCoords,
    currentPolygonLatLngs,
  );

  // Calculate distance from GPS location if available
  let gpsHtml = `<p class="text-slate-400 italic">GPS: Haga clic en "Mi Ubicación"</p>`;
  if (userLocationCoords) {
    const distanciaGps = calcularDistanciaMinima(
      userLocationCoords,
      currentPolygonLatLngs,
    );
    gpsHtml = `<p class="text-sky-300"><strong>Distancia desde GPS:</strong> ${distanciaGps.toLocaleString()} metros</p>`;
  }

  if (!currentAttributes && !currentAttributesCatastro) {
    content.innerHTML = `
                    <p><strong>Departamento:</strong> ${depto_text}</p>
                    <p><img src="exclamation-triangle.svg" class="alert_svg">&nbsp;<strong>Índice de Productividad no encontrado.</strong></p>
                    <hr class="border-slate-700 my-1">
                    <p class="text-amber-300"><strong>Distancia (Ubicación por defecto):</strong> ${distanciaFallback.toLocaleString()} metros</p>
                    ${gpsHtml}
                `;
  } else {
    content.innerHTML = `
                    <p><strong>Departamento:</strong> ${depto_text}</p>
                    <p><strong>Área:</strong> ${currentAttributes ? currentAttributes.AREAHA : currentAttributesCatastro.VALAREAH} ha (${currentAttributes ? currentAttributes.AREAMC.toLocaleString() : currentAttributesCatastro.VALAREAM2} m²)</p>
                    <p><strong>Índice de Productividad:</strong> ${currentAttributes ? currentAttributes.IND_CONEAT : currentAttributesCatastro.VALIP}</p>
                    <p><strong>Índice de Valor Real:</strong> ${currentAttributes ? currentAttributes.IND_VR : currentAttributesCatastro.VALIVR}</p>
                    <p style="display:${currentAttributesCatastro ? "flex" : "none"};"><img src="exclamation-triangle.svg" class="alert_svg">&nbsp;<strong>Datos obtenidos de Catastro.</strong></p>
                    
                    <button id="btnGenerandoPDF" disabled style="width:160px;"
                            class="hover:bg-emerald-500 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:hover:bg-slate-600 text-white text-xs font-semibold px-4 py-1.5 rounded transition shadow flex items-center justify-center gap-2 whitespace-nowrap">
                        <svg id="btnPDFSpinner"
                            class="w-4 h-4 animate-spin text-white flex-shrink-0"
                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle class="opacity-25" cx="12" cy="12" r="10"
                                    stroke="currentColor" stroke-width="4"></circle>
                            <path class="opacity-75" fill="currentColor"
                                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                        </svg>
                        <span tid="btnPDFTexto">Generando PDF...</span>
                    </button>
                    <a id="btnPDF" target="_blank" rel="noopener noreferrer" style="width:170px;"
                        class="bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold px-3 py-2 rounded-lg transition shadow flex items-center gap-1.5 no-underline hidden">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                        </svg>
                        Ver Croquis CONEAT
                    </a>
                    <p>
                      <button id="btnGenerarPDF" type="button" style="width:145px;"
                              onclick="continuarFlujo(${numero_padron}, '${codigo_depto}')"
                              class="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition shadow hidden">
                          Generar PDF
                      </button>
                    </p>

                    <!-- NUEVO: label + toggle en la misma línea -->
                    <div class="flex items-center gap-2 pt-1">
                        <span class="text-xs text-slate-300 font-medium">Ver suelos</span>
                        <button id="toggleSuelos" type="button" role="switch" aria-checked="true"
                                class="relative inline-flex h-5 w-9 items-center rounded-full bg-emerald-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400">
                            <span id="toggleSuelosKnob"
                                  class="inline-block h-4 w-4 transform translate-x-[18px] rounded-full bg-slate-300 transition-transform duration-200"></span>
                        </button>
                    </div>

                    <!-- NUEVA: tabla vacía Grupo / Índice / Porcentaje -->
                    <div id="tblSuelos" class="pt-2">
                      <div id="tablaSuelosScroll" class="max-h-[120px] overflow-y-auto rounded-lg border border-slate-700">
                        <table id="tablaSuelos" class="w-full text-xs text-slate-300 border border-slate-700 rounded-lg overflow-hidden">
                            <thead class="bg-slate-800 text-slate-200 sticky top-0 z-10">
                                <tr>
                                    <th class="px-2 py-1.5 text-left font-semibold border-b border-slate-700">Grupo</th>
                                    <th class="px-2 py-1.5 text-right font-semibold border-b border-slate-700">Índice</th>
                                    <th class="px-2 py-1.5 text-right font-semibold border-b border-slate-700">Porcentaje</th>
                                </tr>
                            </thead>
                            <tbody id="tablaSuelosBody" class="divide-y divide-slate-700">
                                <!-- Filas generadas dinámicamente -->
                            </tbody>
                        </table>
                      </div>
                    </div>
                    <hr class="border-slate-700 my-1">
                    <p class="text-amber-300"><strong>Distancia (Ubicación por defecto):</strong> ${distanciaFallback.toLocaleString()} metros</p>
                    ${gpsHtml}
                `;
  }

  mostrarInfoCard();
  //card.classList.remove("hidden");
}

function cerrarCard() {
  document.getElementById("infoCard").classList.add("hidden");
}

function showAlert(msg) {
  document.getElementById("modalMessage").innerText = msg;
  document.getElementById("customModal").classList.remove("hidden");
}

function cerrarModal() {
  document.getElementById("customModal").classList.add("hidden");
}

window.onload = function () {
  // Default center map to fallback location and select padron 732
  map.setView(fallbackCoords, 11);
  //seleccionarPadron(7442);

  const infoCardHeader = document.getElementById("infoCard").children[0];

  infoCardHeader.addEventListener("click", () => {
    toggleInfoCard();
  });
};

const INFO_CARD_BREAKPOINT = 800; // px

/**
 * Indica si estamos en resolución pequeña (< 800px).
 */
function esPantallaPequena() {
  return window.innerWidth < INFO_CARD_BREAKPOINT;
}

/**
 * Colapsa o despliega el contenido de la infoCard (solo en móvil).
 */
function toggleInfoCard() {
  if (!esPantallaPequena()) return; // En desktop no hace nada

  const contenido = document.getElementById("cardContent");
  const chevron = document.getElementById("infoCardChevron");
  if (!contenido) return;

  const estaColapsado = contenido.classList.contains("max-h-0");

  if (estaColapsado) {
    // Desplegar
    contenido.classList.remove("max-h-0", "opacity-0");
    contenido.classList.add("max-h-[60vh]", "opacity-100", "overflow-y-auto");
    if (chevron) chevron.style.transform = "rotate(180deg)";
  } else {
    // Colapsar
    contenido.classList.remove(
      "max-h-[60vh]",
      "opacity-100",
      "overflow-y-auto",
    );
    contenido.classList.add("max-h-0", "opacity-0");
    if (chevron) chevron.style.transform = "rotate(0deg)";
  }
}

/**
 * Asegura que al mostrar la card en móvil, arranque colapsada.
 * Llama a esto cada vez que hagas infoCard.classList.remove('hidden').
 */
function mostrarInfoCard() {
  const card = document.getElementById("infoCard");
  if (!card) return;

  card.classList.remove("hidden");

  const contenido = document.getElementById("cardContent");
  const chevron = document.getElementById("infoCardChevron");

  if (esPantallaPequena()) {
    // Colapsado por defecto en móvil
    contenido.classList.remove(
      "max-h-[60vh]",
      "opacity-100",
      "overflow-y-auto",
    );
    contenido.classList.add("max-h-0", "opacity-0");
    if (chevron) chevron.style.transform = "rotate(0deg)";
  } else {
    // En desktop siempre expandido
    contenido.classList.remove("max-h-0", "opacity-0");
    contenido.classList.add("max-h-none", "opacity-100");
    if (chevron) chevron.style.transform = "rotate(0deg)";
  }
}

/**
 * Al cambiar el tamaño de la ventana, ajusta el estado de la card.
 */
window.addEventListener("resize", () => {
  const card = document.getElementById("infoCard");
  if (!card || card.classList.contains("hidden")) return;

  const contenido = document.getElementById("cardContent");
  const chevron = document.getElementById("infoCardChevron");

  if (esPantallaPequena()) {
    // Si pasa a móvil, colapsar
    contenido.classList.remove(
      "max-h-none",
      "max-h-[60vh]",
      "opacity-100",
      "overflow-y-auto",
    );
    contenido.classList.add("max-h-0", "opacity-0");
    if (chevron) chevron.style.transform = "rotate(0deg)";
  } else {
    // Si pasa a desktop, expandir siempre
    contenido.classList.remove(
      "max-h-0",
      "opacity-0",
      "max-h-[60vh]",
      "overflow-y-auto",
    );
    contenido.classList.add("max-h-none", "opacity-100");
    if (chevron) chevron.style.transform = "rotate(0deg)";
  }
});

function mostrarSpinnerBuscar() {
  const spinner = document.getElementById("btnBuscarSpinner");
  const texto = document.getElementById("btnBuscarTexto");
  if (spinner) spinner.classList.remove("hidden");
  if (texto) texto.textContent = "Buscando..."; // opcional
}

function ocultarSpinnerBuscar() {
  const spinner = document.getElementById("btnBuscarSpinner");
  const texto = document.getElementById("btnBuscarTexto");
  if (spinner) spinner.classList.add("hidden");
  if (texto) texto.textContent = "Buscar";
}

function mostrarSpinnerPDF() {
  const spinner = document.getElementById("btnGenerandoPDF");
  if (spinner) spinner.classList.remove("hidden");
}

function ocultarSpinnerPDF() {
  const spinner = document.getElementById("btnGenerandoPDF");
  if (spinner) spinner.classList.add("hidden");
}

// State variables
let isClosed = false;
let isDrawing = false;
let points = [];
let markers = [];
let tempLine = null;
let fixedLines = [];
let finalPolygon = null;
let liveTooltip = L.tooltip({
  permanent: true,
  direction: "right",
  offset: [10, 0],
  className: "distance-tooltip",
});

// UI Elements
const btnStart = document.getElementById("btn-start");
const btnUndo  = document.getElementById("btn-undo");
const btnClose = document.getElementById("btn-close");
const btnClear = document.getElementById("btn-clear");
//const resultDiv = document.getElementById("result");

// Start Drawing
btnStart.addEventListener("click", () => {
  resetDrawing();
  isDrawing = true;
  btnStart.textContent = "Dibujando...";
  map.getContainer().style.cursor = "crosshair";
  //resultDiv.innerHTML = "Click on the map to place points.";
});

// Close Polygon via Button
btnClose.addEventListener("click", () => {
  if (points.length >= 3) {
    btnClear.classList.remove("hidden");
    finishPolygon();
  }
});

// Undo Last Point
btnUndo.addEventListener("click", () => {
  undoLastPoint();
});

// 4. Clear Map
btnClear.addEventListener("click", () => {
  resetDrawing();
  btnClear.classList.add("hidden");
  //resultDiv.innerHTML = "Map cleared.";
});

// 5. Handle Map Click (Add Vertex)
map.on("click", (e) => {
  if (!isDrawing) return;

  btnStart.disabled = true;

  const latlng = e.latlng;
 

  const index = points.length;

  // Create vertex marker
  const isFirstPoint = points.length === 0;
  points.push(latlng);
  btnUndo.classList.remove("hidden");

  const icon = L.divIcon({
  className: isFirstPoint ? 'vertex-icon first-point' : 'vertex-icon',
  iconSize: isFirstPoint ? [15, 15] : [12, 12],
  iconAnchor: isFirstPoint ? [7.5, 7.5] : [6, 6]
});

  const marker = L.marker(latlng, {
      icon: icon,
      draggable: true
    }).addTo(map);

  // Store current index on the marker so dragging updates the right vertex
    marker._vertexIndex = index;

  // Clicking the first point closes the polygon
  if (isFirstPoint) {
    marker.bindTooltip("Click aquí para cerrar el área.", { direction: "top" });
    marker.on("click", (ev) => {
      L.DomEvent.stopPropagation(ev); // Prevent adding another point
      if (points.length >= 3) finishPolygon();
    });
  }

  // Recalculate geometry in real time while dragging any marker
    marker.on('drag', (ev) => {
      const movedLatLng = ev.target.getLatLng();
      points[marker._vertexIndex] = movedLatLng;
      renderGeometry();
    });

  markers.push(marker);

  // Draw permanent segment & label between previous point and current point
  if (points.length > 1) {
    const prevPoint = points[points.length - 2];
    const segment = L.polyline([prevPoint, latlng], {
      color: "#2563eb",
      weight: 3,
    }).addTo(map);

    // Calculate real-world distance in meters
    const distMeters = prevPoint.distanceTo(latlng);
    segment
      .bindTooltip(`${distMeters.toFixed(2)} m`, {
        permanent: true,
        direction: "center",
        className: "distance-tooltip",
      })
      .openTooltip();

    fixedLines.push(segment);
  }

  // Show "Close Polygon" button once we have at least 3 points
  if (points.length >= 3) {
    btnClose.classList.remove("hidden");
  }
});

// 6. Render All Segments, Distances, and Polygon Area
  function renderGeometry() {
    // Clear existing segment lines & distance tooltips
    fixedLines.forEach(line => map.removeLayer(line));
    fixedLines = [];

    // Draw open chain segments (0->1, 1->2, ...)
    for (let i = 1; i < points.length; i++) {
      createSegment(points[i - 1], points[i]);
    }

    // If polygon is closed, draw closing segment and update filled shape + area
    if (isClosed && points.length >= 3) {
      createSegment(points[points.length - 1], points[0]);

      if (finalPolygon) {
        finalPolygon.setLatLngs(points);
      } else {
        finalPolygon = L.polygon(points, {
          color: '#16a34a',
          fillColor: '#22c55e',
          fillOpacity: 0.3
        }).addTo(map);
      }

      calculateAndDisplayArea();
    } else if (finalPolygon) {
      map.removeLayer(finalPolygon);
      finalPolygon = null;
    }
  }

  function createSegment(p1, p2) {
    const segment = L.polyline([p1, p2], { color: '#2563eb', weight: 3 }).addTo(map);
    const distMeters = p1.distanceTo(p2);
    segment.bindTooltip(`${distMeters.toFixed(2)} m`, {
      permanent: true,
      direction: 'center',
      className: 'distance-tooltip'
    }).openTooltip();
    fixedLines.push(segment);
  }

function calculateAndDisplayArea() {
  const coords = points.map((p) => [p.lng, p.lat]);
  coords.push(coords[0]);
  const turfPolygon = turf.polygon([coords]);

  const areaSqMeters = turf.area(turfPolygon);
  const areaHectares = areaSqMeters / 10000;

  const summaryHTML = `
    Área: <b>${areaSqMeters.toLocaleString(undefined, { maximumFractionDigits: 1 })} m²</b><br>
    Hectáreas: <b>${areaHectares.toLocaleString(undefined, { maximumFractionDigits: 2 })} ha</b>
  `;

  if (finalPolygon.getTooltip()) {
    finalPolygon.setTooltipContent(summaryHTML);
  } else {
    finalPolygon.bindTooltip(summaryHTML);
  }
}

// 6. Handle Mouse Move (Live Line & Distance Measurement)
map.on("mousemove", (e) => {
  if (!isDrawing || points.length === 0) return;

  const lastPoint = points[points.length - 1];
  const currentMouse = e.latlng;

  // Update or create dashed preview line
  if (!tempLine) {
    tempLine = L.polyline([lastPoint, currentMouse], {
      color: "#2563eb",
      weight: 2,
      dashArray: "5, 8",
    }).addTo(map);
  } else {
    tempLine.setLatLngs([lastPoint, currentMouse]);
  }

  // Calculate real-world distance in meters using Leaflet's Haversine formula
  const distance = lastPoint.distanceTo(currentMouse);

  // Update floating tooltip
  liveTooltip
    .setLatLng(currentMouse)
    .setContent(`${distance.toFixed(2)} m`)
    .addTo(map);
});

// 7. Finish & Close Polygon
function finishPolygon() {
  isDrawing = false;
  isClosed = true;
  map.getContainer().style.cursor = "";
  btnStart.disabled = false;
  btnStart.textContent = "Trazar área";
  btnClose.classList.add("hidden");

  if (tempLine) {
    map.removeLayer(tempLine);
    tempLine = null;
  }
  map.removeLayer(liveTooltip);

  renderGeometry();
}

function undoLastPoint() {
  if (points.length === 0) return;

  points.pop();
  const lastMarker = markers.pop();
  map.removeLayer(lastMarker);

  // If the polygon was already closed, reopen it in drawing mode
  if (isClosed) {
    isClosed = false;
    isDrawing = true;
    map.getContainer().style.cursor = "crosshair";
    btnStart.disabled = true;
    btnClear.classList.add("hidden");

    if (finalPolygon) {
      map.removeLayer(finalPolygon);
      finalPolygon = null;
    }
  }

  // Clean up preview line & tooltip if no points remain
  if (points.length === 0) {
    btnStart.disabled = false;
    isDrawing = false;
    if (tempLine) {
      map.removeLayer(tempLine);
      tempLine = null;
    }
    map.removeLayer(liveTooltip);
  }

  // Toggle button visibility
  btnUndo.classList.toggle("hidden", points.length === 0);
  btnClose.classList.toggle("hidden", !(isDrawing && points.length >= 3));

  renderGeometry();
  finalPolygon.bindTooltip(summaryHTML);
}

// 8. Reset Helper
function resetDrawing() {
  isClosed = false;
  isDrawing = false;
  map.getContainer().style.cursor = "";
  btnStart.disabled = false;
  btnClose.classList.add("hidden");
  btnUndo.classList.add("hidden");

  points = [];
  markers.forEach((m) => map.removeLayer(m));
  markers = [];
  fixedLines.forEach((l) => map.removeLayer(l));
  fixedLines = [];
  if (tempLine) map.removeLayer(tempLine);
  tempLine = null;
  if (finalPolygon) map.removeLayer(finalPolygon);
  finalPolygon = null;
  map.removeLayer(liveTooltip);
}

// 9. Cancel drawing with Escape
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" && e.key !== "Esc") return;
  if (!isDrawing) return; // solo actúa si hay un dibujo en curso

  e.preventDefault();
  e.stopPropagation();
  cancelDrawing();

  // Si el foco quedó en el panel de historial, quitarlo
  const historial = document.getElementById("historialPadrones");
  if (historial && historial.contains(document.activeElement)) {
    document.activeElement.blur();
  }
});

function cancelDrawing() {
  // Detener estado de dibujo
  isDrawing = false;
  isClosed = false;
  map.getContainer().style.cursor = "";

  // Restaurar botones al estado inicial
  btnStart.disabled = false;
  btnStart.classList.remove("hidden");
  btnClose.classList.add("hidden");
  btnClear.classList.add("hidden");
  btnUndo.classList.add("hidden");

  // Limpiar vértices (marcadores)
  markers.forEach((m) => map.removeLayer(m));
  markers = [];

  // Limpiar segmentos permanentes ya colocados durante el dibujo en curso
  fixedLines.forEach((l) => map.removeLayer(l));
  fixedLines = [];

  // Limpiar línea temporal y tooltip flotante
  if (tempLine) {
    map.removeLayer(tempLine);
    tempLine = null;
  }
  map.removeLayer(liveTooltip);

  // Limpiar polígono final si por alguna razón existía uno en curso
  if (finalPolygon) {
    map.removeLayer(finalPolygon);
    finalPolygon = null;
  }

  // Vaciar puntos
  points = [];
}

/**
 * Consulta la capa CONEAT (ID 1) por intersección con los anillos de un padrón.
 *
 * @param {Array} anillos - Array de anillos. Cada anillo es un array de [x, y] en SR 32721 (UTM 21S).
 *                          Ejemplo: [[[x1,y1],[x2,y2],...]]  (polígono con un anillo)
 *                          o [[[x1,y1],...], [[x1,y1],...]] (polígono con huecos).
 * @returns {Promise<Object>} Respuesta JSON del servicio.
 */
async function obtenerSuelos(anillos) {
  let anillos_suelos = null;
  const url =
    "https://dgrn.mgap.gub.uy/arcgis/rest/services/CONEAT/SuelosConeat/MapServer/1/query";

  // Geometría en formato Esri JSON (polígono con anillos)
  const geometry = {
    rings: anillos,
    spatialReference: { wkid: 32721 },
  };

  // Parámetros del query
  const params = new URLSearchParams({
    f: "json",
    where: "1=1", // sin filtro por atributo
    geometry: JSON.stringify(geometry),
    geometryType: "esriGeometryPolygon",
    spatialRel: "esriSpatialRelIntersects", // polígonos CONEAT que intersectan el padrón
    inSR: "32721",
    outSR: "32721",
    outFields: "OBJECTID,SC", // campos disponibles
    returnGeometry: "true",
    returnTrueCurves: "false",
    maxAllowableOffset: "0",
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    },
    body: params.toString(),
  });

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status} al consultar CONEAT`);
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(
      `Error del servicio: ${data.error.message} (code ${data.error.code})`,
    );
  } else if (!data.features || data.features.length === 0) {
    console.log("Polígonos de suelos no encontrados.");
  } else {
    anillos_suelos = data.features;
  }

  return anillos_suelos;
}

function renderTablaSuelos(rows) {
  // rows = [{ grupo: '5.02b', indice: 83, porcentaje: 42.93 }, ...]
  const tbody = document.getElementById("tablaSuelosBody");
  tbody.innerHTML = rows
    .map(
      (r) => `
    <tr>
      <td class="px-2 py-1.5 text-left">${r.grupo}</td>
      <td class="px-2 py-1.5 text-right">${r.indice ?? "-"}</td>
      <td class="px-2 py-1.5 text-right">${r.porcentaje.toFixed(2)}%</td>
    </tr>
  `,
    )
    .join("");
}
