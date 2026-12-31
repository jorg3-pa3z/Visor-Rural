const padronInput = document.getElementById("padronInput");
const departamentoSelect = document.getElementById("departamentos");
const btnBuscar = document.getElementById("btnBuscar");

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

  /*
  const url =
    "http://gis.catastro.gub.uy/arcgis/rest/services/v2022/Mapa_Base_DNCv_11_2022Prod/MapServer/14/query?f=json" +
    "&where=" +
    encodeURIComponent(
      `NUMDEPTO = ${codigo_depto} AND NUMPAD = ${numero_padron}`,
    ) +
    "&returnGeometry=false" +
    "&spatialRel=esriSpatialRelIntersects" +
    "&outFields=*";
    */

  //Llamas al proxy en TU dominio HTTPS, no a Catastro
  const url = `proxy_catastro.php?${params.toString()}`;

  try {
    /*
    const response = await fetch(url, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();

    // Validar que existan features
    if (!data.features || data.features.length === 0) {
      //showAlert("Área no encontrada en Catastro.");
      return null;
    }

    return data.features[0].attributes;

    */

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
    let padronPoligono = null;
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
        }

        map.fitBounds(currentPolygonLayer.getBounds(), { padding: [50, 50] });
        padronPoligono = currentPolygonLayer.toGeoJSON();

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
            const features_suelos_len = features_suelos.length;

            for (var i = 0; i < features_suelos_len; i++) {
              const suelos = features_suelos[i].geometry.rings;
              const suelos_len = suelos.length;

              for (var j = 0; j < suelos_len; j++) {
                currentPolygonLatLngs = suelos[j].map((coord) => {
                  const converted = utmToLatLon(coord[0], coord[1], 21, true);
                  return [converted[0], converted[1]];
                });

                currentPolygonLayer = L.polygon(currentPolygonLatLngs, {
                  color: "#00F", // borde
                  fillColor: "#00F", // relleno
                  fillOpacity: 0.1,
                  weight: 2,
                  dashArray: "4, 4", // borde discontinuo
                }).addTo(map);
              }
            }

            suelosPoligono = currentPolygonLayer.toGeoJSON();

            // 2. Definir dos polígonos (formato GeoJSON: [longitud, latitud])
            const poly1 = turf.polygon([
              padronPoligono.geometry.coordinates[0],
            ]);

            const poly2 = turf.polygon([
              suelosPoligono.geometry.coordinates[0],
            ]);

            // 3. Calcular la intersección
            const intersection = turf.intersect(
              turf.featureCollection([poly1, poly2]),
            );

            L.geoJSON(intersection, {
              style: { color: "white", weight: 3, fillOpacity: 0.5 },
            }).addTo(map);

            const nuevopoligono = intersection;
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
                        <span id="btnPDFTexto">Generando PDF...</span>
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

/**
 * Computes the intersection of two convex polygons using Sutherland-Hodgman clipping.
 * Each polygon is an array of [lng, lat] pairs.
 *
 * @param {Array<[number, number]>} subjectPolygon
 * @param {Array<[number, number]>} clipPolygon
 * @returns {Array<[number, number]>} Intersecting polygon ring (closed), or [] if disjoint
 */
function intersectConvexPolygons(subjectPolygon, clipPolygon) {
  const stripClosingPoint = (ring) => {
    if (!Array.isArray(ring) || ring.length === 0) return [];
    const [firstLng, firstLat] = ring[0];
    const [lastLng, lastLat] = ring[ring.length - 1];
    return firstLng === lastLng && firstLat === lastLat
      ? ring.slice(0, -1)
      : ring.slice();
  };

  const ensureWinding = (ring, clockwise = false) => {
    const pts = stripClosingPoint(ring);
    if (pts.length < 3) return [];
    let signedArea2 = 0;
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % pts.length];
      signedArea2 += x1 * y2 - x2 * y1;
    }
    const isClockwise = signedArea2 < 0;
    return isClockwise === clockwise ? pts : pts.reverse();
  };

  // Sutherland-Hodgman expects counter-clockwise winding so interior is to the left of each edge
  const clipRing = ensureWinding(clipPolygon, false);
  let outputList = ensureWinding(subjectPolygon, false);

  if (clipRing.length < 3 || outputList.length < 3) {
    return [];
  }

  const isInside = (p, edgeStart, edgeEnd) => {
    return (
      (edgeEnd[0] - edgeStart[0]) * (p[1] - edgeStart[1]) -
        (edgeEnd[1] - edgeStart[1]) * (p[0] - edgeStart[0]) >=
      0
    );
  };

  const computeIntersection = (s, e, edgeStart, edgeEnd) => {
    const [x1, y1] = s;
    const [x2, y2] = e;
    const [x3, y3] = edgeStart;
    const [x4, y4] = edgeEnd;

    const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (Math.abs(denom) < 1e-15) {
      return [x2, y2];
    }

    const cross1 = x1 * y2 - y1 * x2;
    const cross2 = x3 * y4 - y3 * x4;

    const px = (cross1 * (x3 - x4) - (x1 - x2) * cross2) / denom;
    const py = (cross1 * (y3 - y4) - (y1 - y2) * cross2) / denom;
    return [px, py];
  };

  for (let i = 0; i < clipRing.length; i++) {
    const edgeStart = clipRing[i];
    const edgeEnd = clipRing[(i + 1) % clipRing.length];
    const inputList = outputList;
    outputList = [];

    if (inputList.length === 0) break;

    let s = inputList[inputList.length - 1];
    for (const e of inputList) {
      if (isInside(e, edgeStart, edgeEnd)) {
        if (!isInside(s, edgeStart, edgeEnd)) {
          outputList.push(computeIntersection(s, e, edgeStart, edgeEnd));
        }
        outputList.push(e);
      } else if (isInside(s, edgeStart, edgeEnd)) {
        outputList.push(computeIntersection(s, e, edgeStart, edgeEnd));
      }
      s = e;
    }
  }

  // Deduplicate near-identical consecutive points and close the polygon ring
  const cleaned = [];
  for (const pt of outputList) {
    const prev = cleaned[cleaned.length - 1];
    if (!prev || Math.hypot(pt[0] - prev[0], pt[1] - prev[1]) > 1e-12) {
      cleaned.push(pt);
    }
  }

  if (cleaned.length < 3) {
    return [];
  }

  cleaned.push([...cleaned[0]]);
  return cleaned;
}
