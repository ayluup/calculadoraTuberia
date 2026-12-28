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

const $ = id => document.getElementById(id);

let tramos = [];

function numero(texto) {
    const valor = texto.trim().replace(',', '.');

    if (!/^\d+(\.\d+)?$/.test(valor)) {
        return NaN;
    }

    return Number(valor);
}

function formato(valor, decimales = 2) {
    return valor.toLocaleString('es-AR', {
        minimumFractionDigits: decimales,
        maximumFractionDigits: decimales
    });
}

function calcularDiametro(longitud, metros) {
    const fila = TABLA.find(f => f[0] >= longitud);

    if (!fila) return 'Fuera de tabla';

    const indice = fila.slice(1).findIndex(
        capacidad => capacidad >= metros * 1000
    );

    if (indice === -1) return 'Supera la tabla';

    return DE[indice];
}
function calcular() {
    const nombre = $('nombre').value.trim();
    const real = numero($('real').value);
    const consumo = numero($('consumo').value);

    const validoReal = Number.isFinite(real) && real > 0;
    const validoConsumo = Number.isFinite(consumo) && consumo > 0;

    const equivalente = validoReal ? real * 0.12 : 0;
    const total = validoReal ? real + equivalente : 0;
    const metros = validoConsumo ? consumo / PODER_CALORIFICO : 0;

    $('consumoResultado').textContent =
        validoConsumo ? consumo.toLocaleString('es-AR') + ' kcal/h' : '—';

    $('realResultado').textContent =
        validoReal ? formato(real) + ' m' : '—';

    $('equivalente').textContent =
        validoReal ? formato(equivalente) + ' m' : '—';

    $('total').textContent =
        validoReal ? formato(total) + ' m' : '—';

    $('metros').textContent =
        validoConsumo ? formato(metros, 2) + ' m³/h' : '—';

    const valido = nombre && validoReal && validoConsumo;

    let diametro = '—';

    if (valido) {
        diametro = calcularDiametro(total, metros);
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

function actualizarTabla() {
    const filas = $('filas');

    filas.innerHTML = '';

    tramos.forEach((tramo, indice) => {
        const fila = document.createElement('tr');

        const valores = [
            tramo.nombre,
            formato(tramo.real,1) + ' m',
            formato(tramo.equivalente) + ' m',
            formato(tramo.total) + ' m',
            tramo.consumo.toLocaleString('es-AR') + ' kcal/h',
            formato(tramo.metros, 2),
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

$('form').addEventListener('submit', agregarTramo);

$('nombre').addEventListener('input', calcular);
$('real').addEventListener('input', calcular);
$('consumo').addEventListener('input', calcular);

calcular();const botonCad = document.createElement('button');
botonCad.type = 'button';
botonCad.textContent = 'Copiar';
$('filas').closest('table').after(botonCad);

botonCad.addEventListener('click', async () => {
    if (!tramos.length) return alert('Primero agregá un tramo');

    const titulos = ['Tramo', 'Long. real', 'Long. equiv.', 'Long. total',
                     'Consumo', 'm3/h', 'Diametro'];
    const datos = [titulos, ...[...$('filas').rows].map(fila =>
        [...fila.cells].slice(0, 7).map(celda => celda.textContent)
    )];

    const limpiar = s => s.replace(/\\/g, '/').replace(/"/g, "'")
                          .replace(/Ø\s*/g, '%%c');
    const x = [0];
    titulos.forEach((_, i) =>
        x.push(x[i] + Math.max(...datos.map(f => f[i].length)) + 2));
    const ancho = x[x.length - 1];
    const alto = datos.length * 2;

    const dibujo = [];
    for (let i = 0; i <= datos.length; i++)
        dibujo.push(`(ln 0 ${i * 2} ${ancho} ${i * 2})`);
    x.forEach(c => dibujo.push(`(ln ${c} 0 ${c} ${alto})`));
    datos.forEach((fila, i) => fila.forEach((valor, j) =>
        dibujo.push(`(tx ${x[j] + 1} ${i * 2 + 1.5} "${limpiar(valor)}")`)));

    const lisp = [
        '(progn',
        '(setq p (getpoint "\\nEsquina superior izquierda: "))',
        '(setq h (getdist p "\\nAltura de texto: "))',
        '(defun pp (a b) (trans (list (+ (car p) (* a h)) (- (cadr p) (* b h)) 0.0) 1 0))',
        `(defun ln (a b c d) (entmake (list '(0 . "LINE") (cons 10 (pp a b)) (cons 11 (pp c d)))))`,
        `(defun tx (a b s) (entmake (list '(0 . "TEXT") (cons 10 (pp a b)) (cons 40 h) (cons 1 s))))`,
        ...dibujo,
        '(princ))'
    ].join('\n') + '\n';

    try {
        await navigator.clipboard.writeText(lisp);
        botonCad.textContent = 'Copiado';
    } catch {
        botonCad.textContent = 'No se pudo copiar';
    }
    setTimeout(() => botonCad.textContent = 'Copiar', 2000);
});