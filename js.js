
const DE = [20, 25, 32, 40, 50, 63, 75, 90, 110];

const TABLA = [
    [1, 5594, 12377, 27244, 54867, 105108, 195331, 276299, 413150, 751360],
    [2, 3956, 8752, 19264, 38797, 74323, 138120, 195373, 292141, 531292],
    [3, 3230, 7146, 15729, 31678, 60684, 112775, 159521, 238532, 433798],
    [4, 2797, 6188, 13622, 27434, 52554, 97666, 138150, 206575, 375680],
    [5, 2502, 5535, 12184, 24537, 47006, 87355, 123565, 184766, 336018],
    [6, 2284, 5053, 11122, 22399, 42910, 79744, 112799, 168668, 306741],
    [7, 2114, 4678, 10297, 20738, 39727, 73828, 104431, 156156, 283987],
    [8, 1978, 4376, 9632, 19399, 37161, 69060, 97687, 146071, 265646],
    [9, 1865, 4126, 9081, 18289, 35036, 65110, 92100, 137717, 250453],
    [10, 1769, 3914, 8615, 17351, 33238, 61769, 87373, 130649, 237601],
    [12, 1615, 3573, 7865, 15839, 30342, 56387, 79761, 119266, 216899],
    [14, 1495, 3308, 7281, 14664, 28091, 52204, 73844, 110419, 200809],
    [16, 1399, 3094, 6811, 13717, 26277, 48833, 69075, 103287, 187840],
    [18, 1319, 2917, 6421, 12932, 24774, 46040, 65124, 97380, 177097],
    [20, 1251, 2768, 6092, 12269, 23503, 43677, 61782, 92383, 168009],
    [22, 1193, 2639, 5808, 11698, 22409, 41645, 58907, 88084, 160190],
    [24, 1142, 2526, 5561, 11200, 21455, 39872, 56399, 84334, 153371],
    [26, 1097, 2427, 5343, 10760, 20613, 38308, 54187, 81025, 147354],
    [28, 1057, 2339, 5149, 10369, 19864, 36914, 52216, 78078, 141994],
    [30, 1021, 2260, 4974, 10017, 19190, 35662, 50445, 75431, 137179],
    [32, 989, 2188, 4816, 9699, 18581, 34530, 48843, 73035, 132823],
    [34, 959, 2123, 4672, 9410, 18026, 33499, 47385, 70855, 128857],
    [36, 932, 2063, 4541, 9145, 17518, 32555, 46050, 68858, 125227],
    [38, 908, 2008, 4420, 8901, 17051, 31687, 44822, 67022, 121887],
    [40, 885, 1957, 4308, 8675, 16619, 30885, 43687, 65325, 118800],
    [42, 863, 1910, 4204, 8466, 16219, 30140, 42634, 63750, 115937],
    [44, 843, 1866, 4107, 8272, 15846, 29447, 41654, 62285, 113272],
    [46, 825, 1825, 4017, 8090, 15497, 28800, 40738, 60916, 110782],
    [48, 807, 1786, 3932, 7919, 15171, 28194, 39880, 59633, 108449],
    [50, 791, 1750, 3853, 7759, 14865, 27624, 39075, 58428, 106258],
    [55, 754, 1669, 3674, 7398, 14173, 26338, 37256, 55709, 101313],
    [60, 722, 1598, 3517, 7083, 13569, 25217, 35670, 53337, 97000],
    [65, 694, 1535, 3379, 6805, 13037, 24228, 34271, 51245, 93195],
    [70, 669, 1479, 3256, 6558, 12563, 23347, 33024, 49381, 89805],
    [75, 646, 1429, 3146, 6336, 12137, 22555, 31904, 47706, 86760],
    [80, 625, 1384, 3046, 6134, 11751, 21839, 30891, 46192, 84005],
    [85, 607, 1342, 2955, 5951, 11401, 21187, 29969, 44812, 81496],
    [90, 590, 1305, 2872, 5784, 11079, 20590, 29124, 43550, 79200],
    [95, 574, 1270, 2795, 5629, 10784, 20041, 28348, 42388, 77088],
    [100, 559, 1238, 2724, 5487, 10511, 19533, 27630, 41315, 75136],
    [105, 546, 1208, 2659, 5354, 10258, 19062, 26964, 40319, 73325],
    [110, 533, 1180, 2598, 5231, 10022, 18624, 26344, 39392, 71639],
    [115, 522, 1154, 2541, 5116, 9801, 18215, 25765, 38526, 70065],
    [120, 511, 1130, 2487, 5009, 9595, 17831, 25223, 37715, 68589],
    [125, 500, 1107, 2437, 4907, 9401, 17471, 24713, 36953, 67204],
    [130, 491, 1086, 2389, 4812, 9219, 17132, 24233, 36236, 65899],
    [135, 481, 1065, 2345, 4722, 9046, 16811, 23780, 35558, 64667],
    [140, 473, 1046, 2303, 4637, 8883, 16509, 23352, 34918, 63501],
    [145, 465, 1028, 2262, 4556, 8729, 16221, 22945, 34310, 62397],
    [150, 457, 1011, 2224, 4480, 8582, 15949, 22560, 33734, 61348],
    [155, 449, 994, 2188, 4407, 8443, 15689, 22193, 33185, 60351],
    [160, 442, 978, 2154, 4338, 8310, 15442, 21843, 32662, 59400],
    [165, 436, 964, 2121, 4271, 8183, 15207, 21510, 32164, 58493],
    [170, 429, 949, 2090, 4208, 8061, 14981, 21191, 31687, 57627],
    [175, 423, 936, 2059, 4148, 7945, 14766, 20886, 31231, 56797],
    [180, 417, 923, 2031, 4090, 7834, 14559, 20594, 30794, 56003],
    [185, 411, 910, 2003, 4034, 7728, 14361, 20314, 30375, 55241],
    [190, 406, 898, 1976, 3980, 7625, 14171, 20045, 29973, 54509],
    [195, 401, 886, 1951, 3929, 7527, 13988, 19786, 29586, 53806],
    [200, 396, 875, 1926, 3880, 7432, 13812, 19537, 29214, 53129]
];

const PODER_CALORIFICO = 9300;
const MAX_LONGITUD_REAL = 200;

const $ = id => document.getElementById(id);

let tramos = [];

// Convierte números con punto o coma decimal.
function numero(texto) {
    const valor = String(texto).trim().replace(',', '.');

    if (!/^\d+(\.\d+)?$/.test(valor)) {
        return NaN;
    }

    return Number(valor);
}

// Da formato a los números.
function formato(valor, decimales = 2) {
    return valor.toLocaleString('es-AR', {
        minimumFractionDigits: decimales,
        maximumFractionDigits: decimales
    });
}

// Busca el diámetro según longitud REAL y caudal.
function calcularDiametro(longitudReal, metrosCubicos) {

    if (
        !Number.isFinite(longitudReal) ||
        longitudReal <= 0 ||
        longitudReal > MAX_LONGITUD_REAL
    ) {
        return 'Fuera de tabla';
    }

    // Busca la siguiente longitud disponible.
    const fila = TABLA.find(f => f[0] >= longitudReal);

    if (!fila) {
        return 'Fuera de tabla';
    }

    // Convierte m³/h a litros/h.
    const litrosHora = metrosCubicos * 1000;

    // Compara el caudal con cada diámetro.
    const indice = fila.slice(1).findIndex(
        capacidad => capacidad >= litrosHora
    );

    if (indice === -1) {
        return 'Supera la tabla';
    }

    return DE[indice];
}

// Realiza los cálculos del tramo.
function calcular() {

    const nombre = $('nombre').value.trim();
    const real = numero($('real').value);
    const consumo = numero($('consumo').value);

    const validoReal =
        Number.isFinite(real) &&
        real > 0 &&
        real <= MAX_LONGITUD_REAL;

    const validoConsumo =
        Number.isFinite(consumo) &&
        consumo > 0;

    // Longitud equivalente: 12 % de la longitud real.
    const equivalente = validoReal ? real * 0.12 : 0;

    // Longitud total.
    const total = validoReal ? real + equivalente : 0;

    // Conversión de kcal/h a m³/h.
    const metros = validoConsumo
        ? consumo / PODER_CALORIFICO
        : 0;

    // Muestra el consumo.
    $('consumoResultado').textContent =
        validoConsumo
            ? consumo.toLocaleString('es-AR') + ' kcal/h'
            : '—';

    // Muestra la longitud real.
    $('realResultado').textContent =
        validoReal
            ? formato(real) + ' m'
            : '—';

    // Muestra la longitud equivalente.
    $('equivalente').textContent =
        validoReal
            ? formato(equivalente) + ' m'
            : '—';

    // Muestra la longitud total.
    $('total').textContent =
        validoReal
            ? formato(total) + ' m'
            : '—';

    // Muestra los metros cúbicos por hora.
    $('metros').textContent =
        validoConsumo
            ? formato(metros, 3) + ' m³/h'
            : '—';

    const valido = nombre && validoReal && validoConsumo;

    let diametro = '—';

    // IMPORTANTE:
    // Se utiliza la longitud REAL, NO la longitud total.
    if (valido) {
        diametro = calcularDiametro(real, metros);
    }

    $('diametro').textContent =
        typeof diametro === 'number'
            ? 'Ø ' + diametro + ' mm'
            : diametro;

    $('mas').disabled = !valido;

    return {
        nombre,
        real,
        equivalente,
        total,
        consumo,
        metros,
        diametro
    };
}

// Agrega un tramo a la tabla.
function agregarTramo(evento) {

    evento.preventDefault();

    const tramo = calcular();

    if ($('mas').disabled) return;

    tramos.push(tramo);

    actualizarTabla();

    $('nombre').value = '';
    $('real').value = '';
    $('consumo').value = '';

    calcular();
}

// Actualiza las filas de la tabla.
function actualizarTabla() {

    const filas = $('filas');

    filas.innerHTML = '';

    tramos.forEach((tramo, indice) => {

        const fila = document.createElement('tr');

        const valores = [
            tramo.nombre,
            formato(tramo.real, 1) + ' m',
            formato(tramo.equivalente) + ' m',
            formato(tramo.total) + ' m',
            tramo.consumo.toLocaleString('es-AR') + ' kcal/h',
            formato(tramo.metros, 3),
            typeof tramo.diametro === 'number'
                ? 'Ø ' + tramo.diametro + ' mm'
                : tramo.diametro
        ];

        valores.forEach(valor => {

            const celda = document.createElement('td');

            celda.textContent = valor;

            fila.appendChild(celda);
        });

        const accion = document.createElement('td');
        const borrar = document.createElement('button');

        borrar.textContent = '×';
        borrar.className = 'borrar';
        borrar.type = 'button';
        borrar.setAttribute('aria-label', 'Eliminar tramo');

        borrar.addEventListener('click', () => {

            tramos.splice(indice, 1);

            actualizarTabla();
        });

        accion.appendChild(borrar);

        fila.appendChild(accion);

        filas.appendChild(fila);
    });
}

// Eventos del formulario.
$('form').addEventListener('submit', agregarTramo);

$('nombre').addEventListener('input', calcular);
$('real').addEventListener('input', calcular);
$('consumo').addEventListener('input', calcular);

// Cálculo inicial.
calcular();

// Botón para copiar la tabla como imagen.
const botonCad = document.createElement('button');

botonCad.type = 'button';
botonCad.textContent = 'Copiar';

$('filas').closest('table').after(botonCad);

// Dibuja la tabla con aspecto de Excel en un canvas.

function dibujarTabla() {

    const titulos = [
        'TRAMO',
        'LONG.REAL',
        'LONG. EQUIV',
        'LONG. TOTAL',
        'CONSUMO',
        'METRO 3',
        'CALCULO',
        'ADOPTADO'
    ];

    const anchos = [90, 105, 115, 115, 125, 105, 110, 150];

    const alineacion = [
        'center', 'right', 'right', 'right',
        'right', 'right', 'center', 'center'
    ];

    const datos = [
        titulos,
        ...tramos.map(t => [
            t.nombre,
            formato(t.real, 1),
            formato(t.equivalente),
            formato(t.total),
            String(t.consumo).replace('.', ','),
            formato(t.metros, 3),
            String(t.diametro),
            String(t.diametro)
        ])
    ];

    const altoTitulo = 45;
    const altoFila = 28;
    const escala = 3;

    const ancho = anchos.reduce((a, b) => a + b, 0);
    const alto = altoTitulo + datos.length * altoFila;

    const canvas = document.createElement('canvas');

    canvas.width = (ancho + 1) * escala;
    canvas.height = (alto + 1) * escala;

    const c = canvas.getContext('2d');

    c.scale(escala, escala);

    // Fondo blanco
    c.fillStyle = '#fff';
    c.fillRect(0, 0, ancho + 1, alto + 1);

    // TÍTULO PRINCIPAL
    c.fillStyle = '#000';
    c.font = 'bold 21px Calibri, Arial, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';

    c.fillText('PLANILLA DE CÁLCULO', ancho / 2, altoTitulo / 2);

    // Tabla
    c.font = '15px Calibri, Arial, sans-serif';
    c.strokeStyle = '#000';
    c.lineWidth = 0.5;

    datos.forEach((fila, i) => {

        let x = 0;

        fila.forEach((valor, j) => {

            const w = anchos[j];
            const y = altoTitulo + i * altoFila;

            c.strokeRect(x + 0.5, y + 0.5, w, altoFila);

            const a = i === 0 ? 'center' : alineacion[j];

            const tx =
                a === 'center'
                    ? x + w / 2
                    : a === 'right'
                        ? x + w - 6
                        : x + 6;

            c.textAlign = a;
            c.fillStyle = '#000';

            if (i === 0) {
                c.font = 'bold 14px Calibri, Arial, sans-serif';
            } else {
                c.font = '15px Calibri, Arial, sans-serif';
            }

            c.fillText(valor, tx, y + altoFila / 2, w - 10);

            x += w;
        });
    });

    return canvas;
}


// Copiar o descargar la imagen de la tabla.
botonCad.addEventListener('click', async () => {

    if (!tramos.length) {
        return alert('Primero agregá un tramo');
    }

    const canvas = dibujarTabla();

    try {

        const imagen = new Promise(ok =>
            canvas.toBlob(ok, 'image/png')
        );

        await navigator.clipboard.write([
            new ClipboardItem({
                'image/png': imagen
            })
        ]);

        botonCad.textContent = 'Copiado';

    } catch {

        const enlace = document.createElement('a');

        enlace.href = canvas.toDataURL('image/png');
        enlace.download = 'tabla.png';
        enlace.click();

        botonCad.textContent = 'Imagen descargada';
    }

    setTimeout(() => {
        botonCad.textContent = 'Copiar';
    }, 2000);
});
