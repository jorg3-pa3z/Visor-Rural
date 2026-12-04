<?php
/**
 * Proxy puente HTTPS -> HTTP para el servicio de Catastro (ArcGIS).
 *
 * Uso desde el frontend:
 *   /proxy_catastro.php?f=json&where=NUMDEPTO%20%3D%207%20AND%20NUMPAD%20%3D%208030&returnGeometry=false&spatialRel=esriSpatialRelIntersects&outFields=*
 *
 * El script toma la query string, la reenvía al endpoint HTTP de Catastro
 * y devuelve la respuesta JSON con los headers CORS adecuados.
 */

// ------------------------------------------------------------------
// 1. Configuración
// ------------------------------------------------------------------
const BASE_URL = 'http://gis.catastro.gub.uy/arcgis/rest/services/v2022/Mapa_Base_DNCv_11_2022Prod/MapServer/14/query';

// Orígenes permitidos para CORS. Ajusta a tu dominio real.
// Usa '*' solo en desarrollo; en producción pon tu dominio HTTPS.
/*$allowedOrigins = [
    'https://tudominio.gub.uy',
    'https://www.tudominio.gub.uy',
    'http://localhost:5500',   // desarrollo
    'http://127.0.0.1:5500',   // desarrollo
];
*/
// Para pruebas rápidas puedes permitir todos:
$allowedOrigins = ['*'];

// ------------------------------------------------------------------
// 2. CORS: validar origen y responder preflight OPTIONS
// ------------------------------------------------------------------
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if (in_array('*', $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: *');
} elseif ($origin !== '' && in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}

header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Access-Control-Max-Age: 86400');

// Preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ------------------------------------------------------------------
// 3. Solo permitir GET
// ------------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Método no permitido. Use GET.']);
    exit;
}

// ------------------------------------------------------------------
// 4. Construir la URL destino reenviando la query string
// ------------------------------------------------------------------
// Solo reenviamos parámetros conocidos de ArcGIS para evitar inyección
// de parámetros arbitrarios (whitelist).
$permitidos = [
    'f', 'where', 'returnGeometry', 'spatialRel', 'outFields',
    'outSR', 'geometry', 'geometryType', 'inSR', 'orderByFields',
    'resultOffset', 'resultRecordCount', 'returnCountOnly',
    'returnIdsOnly', 'returnDistinctValues', 'groupByFieldsForStatistics',
    'outStatistics', 'having', 'token'
];

$query = [];
foreach ($permitidos as $key) {
    if (isset($_GET[$key]) && $_GET[$key] !== '') {
        $query[$key] = $_GET[$key];
    }
}

// Forzar JSON si no viene
if (!isset($query['f'])) {
    $query['f'] = 'json';
}

$url = BASE_URL . '?' . http_build_query($query, '', '&', PHP_QUERY_RFC3986);

// ------------------------------------------------------------------
// 5. Consumir la API HTTP con cURL
// ------------------------------------------------------------------
$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_MAXREDIRS      => 3,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_TIMEOUT        => 30,
    CURLOPT_SSL_VERIFYPEER => false, // La API destino es HTTP; no aplica TLS.
    CURLOPT_USERAGENT      => 'ProxyCatastro/1.0 (+https://tudominio.gub.uy)',
    CURLOPT_HTTPHEADER     => ['Accept: application/json'],
]);

$respuesta = curl_exec($ch);
$httpCode  = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
$contentType = curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
curl_close($ch);

// ------------------------------------------------------------------
// 6. Manejo de errores
// ------------------------------------------------------------------
if ($respuesta === false) {
    http_response_code(502);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'error'   => 'No se pudo conectar con el servicio de Catastro.',
        'detalle' => $curlError,
    ]);
    exit;
}

if ($httpCode < 200 || $httpCode >= 300) {
    http_response_code(502);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'error'   => 'El servicio de Catastro respondió con un estado inesperado.',
        'status'  => $httpCode,
        'cuerpo'  => $respuesta,
    ]);
    exit;
}

// ------------------------------------------------------------------
// 7. Devolver la respuesta tal cual (JSON de ArcGIS)
// ------------------------------------------------------------------
header('Content-Type: ' . ($contentType ?: 'application/json; charset=utf-8'));
header('Cache-Control: no-store');
http_response_code(200);
echo $respuesta;