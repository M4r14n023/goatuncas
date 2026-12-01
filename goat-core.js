// goat-core.js - Configuración, Plantel Dinámico y Motor de Estadísticas Unificado

const GOAT_FIREBASE_CONFIG = {
    apiKey: "AIzaSy" + "CF7n8W4aKKEeK7T_mUhO5MJLuTeP-YQT8",
    authDomain: "hub-universitario.firebaseapp.com",
    databaseURL: "https://hub-universitario-default-rtdb.firebaseio.com",
    projectId: "hub-universitario",
    storageBucket: "hub-universitario.firebasestorage.app",
    messagingSenderId: "642915679228",
    appId: "1:642915679228:web:e6e48b25869d74c14cfe87"
};

if (typeof firebase !== 'undefined' && !firebase.apps.length) {
    firebase.initializeApp(GOAT_FIREBASE_CONFIG);
}

const EQUIPOS_POR_DEFECTO = [
    "Ferro Olavarría",
    "El Rojo Club Indep.",
    "Uncas",
    "Head",
    "La Cardoneta",
    "La Sede",
    "Tercer Tiempo",
    "Tiro Federal",
    "Tresa",
    "La Tribu"
];

const PARTIDOS = [
    { id: 9, tipo: "Dobles Damas A/B", categorias: ["damas_a", "damas_b"], numJugadores: 2, grupo: "damas" },
    { id: 21, tipo: "Dobles Damas A", categorias: ["damas_a"], numJugadores: 2, grupo: "damas" },
    { id: 16, tipo: "Dobles Damas B", categorias: ["damas_b"], numJugadores: 2, grupo: "damas" },
    { id: 26, tipo: "Dobles Damas B/C", categorias: ["damas_b", "damas_c"], numJugadores: 2, grupo: "damas" },
    { id: 1, tipo: "Dobles Damas C-1", categorias: ["damas_c"], numJugadores: 2, grupo: "damas" },
    { id: 22, tipo: "Dobles Damas C-2", categorias: ["damas_c"], numJugadores: 2, grupo: "damas" },
    { id: 4, tipo: "Mixto D (Dama A + Caballero 2da)", categorias: ["damas_a", "caballeros_2da"], numJugadores: 2, mixto: true, grupo: "mixtos" },
    { id: 14, tipo: "Mixto A (Dama A + Caballero 3ra)", categorias: ["damas_a", "caballeros_3ra"], numJugadores: 2, mixto: true, grupo: "mixtos" },
    { id: 19, tipo: "Mixto B (Dama B + Caballero 4ta)", categorias: ["damas_b", "caballeros_4ta"], numJugadores: 2, mixto: true, grupo: "mixtos" },
    { id: 11, tipo: "Mixto E (Dama B + Caballero 5ta)", categorias: ["damas_b", "caballeros_5ta"], numJugadores: 2, mixto: true, grupo: "mixtos" },
    { id: 8, tipo: "Mixto C (Dama C + Caballero 5ta)", categorias: ["damas_c", "caballeros_5ta"], numJugadores: 2, mixto: true, grupo: "mixtos" },
    { id: 20, tipo: "Single Caballero 2da", categorias: ["caballeros_2da"], numJugadores: 1, grupo: "singles" },
    { id: 10, tipo: "Single Caballero 3ra", categorias: ["caballeros_3ra"], numJugadores: 1, grupo: "singles" },
    { id: 6, tipo: "Single Caballero 4ta", categorias: ["caballeros_4ta"], numJugadores: 1, grupo: "singles" },
    { id: 24, tipo: "Single Caballero 5ta", categorias: ["caballeros_5ta"], numJugadores: 1, grupo: "singles" },
    { id: 7, tipo: "Dobles Caballeros 2da/2da", categorias: ["caballeros_2da"], numJugadores: 2, grupo: "dobles_puros" },
    { id: 15, tipo: "Dobles Caballeros 2da", categorias: ["caballeros_2da"], numJugadores: 2, grupo: "dobles_puros" },
    { id: 5, tipo: "Dobles Caballeros 3ra/3ra", categorias: ["caballeros_3ra"], numJugadores: 2, grupo: "dobles_puros" },
    { id: 18, tipo: "Dobles Caballeros 3ra", categorias: ["caballeros_3ra"], numJugadores: 2, grupo: "dobles_puros" },
    { id: 12, tipo: "Dobles Caballeros 4ta/4ta", categorias: ["caballeros_4ta"], numJugadores: 2, grupo: "dobles_puros" },
    { id: 23, tipo: "Dobles Caballeros 4ta", categorias: ["caballeros_4ta"], numJugadores: 2, grupo: "dobles_puros" },
    { id: 3, tipo: "Dobles Caballeros 5ta/5ta", categorias: ["caballeros_5ta"], numJugadores: 2, grupo: "dobles_puros" },
    { id: 13, tipo: "Dobles Caballeros 5ta", categorias: ["caballeros_5ta"], numJugadores: 2, grupo: "dobles_puros" },
    { id: 25, tipo: "Dobles Caballeros 2da/3ra", categorias: ["caballeros_2da", "caballeros_3ra"], numJugadores: 2, grupo: "dobles_combinados" },
    { id: 2, tipo: "Dobles Caballeros 3ra/4ta", categorias: ["caballeros_3ra", "caballeros_4ta"], numJugadores: 2, grupo: "dobles_combinados" },
    { id: 17, tipo: "Dobles Caballeros 4ta/5ta", categorias: ["caballeros_4ta", "caballeros_5ta"], numJugadores: 2, grupo: "dobles_combinados" }
];

const JUGADORES_GOAT_BASE = {
    caballeros_2da: [
        { nombre: "Maxi", categoria: "caballeros_2da" },
        { nombre: "Hernan", categoria: "caballeros_2da" },
        { nombre: "Walter", categoria: "caballeros_2da", capitan: true },
        { nombre: "Charly", categoria: "caballeros_2da" }
    ],
    caballeros_3ra: [
        { nombre: "Mariano", categoria: "caballeros_3ra" },
        { nombre: "Tomy", categoria: "caballeros_3ra" },
        { nombre: "Nico", categoria: "caballeros_3ra" },
        { nombre: "Chicho", categoria: "caballeros_3ra" }
    ],
    caballeros_4ta: [
        { nombre: "Rodri", categoria: "caballeros_4ta" },
        { nombre: "Marce", categoria: "caballeros_4ta" },
        { nombre: "Facu", categoria: "caballeros_4ta" },
        { nombre: "Santi", categoria: "caballeros_4ta" }
    ],
    caballeros_5ta: [
        { nombre: "Toto", categoria: "caballeros_5ta" },
        { nombre: "Tibu", categoria: "caballeros_5ta" },
        { nombre: "Bocha", categoria: "caballeros_5ta" },
        { nombre: "Peka", categoria: "caballeros_5ta" },
        { nombre: "Nacho", categoria: "caballeros_5ta" }
    ],
    damas_a: [
        { nombre: "Caro Demaría", categoria: "damas_a" },
        { nombre: "Kari", categoria: "damas_a" }
    ],
    damas_b: [
        { nombre: "Mariana", categoria: "damas_b" },
        { nombre: "Caro Razquin", categoria: "damas_b" },
        { nombre: "Beltra", categoria: "damas_b" }
    ],
    damas_c: [
        { nombre: "Nelly", categoria: "damas_c" },
        { nombre: "Marina", categoria: "damas_c" },
        { nombre: "Lulu", categoria: "damas_c" },
        { nombre: "Caro Sorbi", categoria: "damas_c" }
    ]
};

const CATEGORIAS_GOAT_KEYS = [
    "caballeros_2da",
    "caballeros_3ra",
    "caballeros_4ta",
    "caballeros_5ta",
    "damas_a",
    "damas_b",
    "damas_c"
];

const JUGADORES_GOAT = JSON.parse(JSON.stringify(JUGADORES_GOAT_BASE));

function aplicarPlantelEnMemoria(nuevoPlantel) {
    if (!nuevoPlantel || typeof nuevoPlantel !== 'object') return;
    CATEGORIAS_GOAT_KEYS.forEach(cat => {
        JUGADORES_GOAT[cat] = Array.isArray(nuevoPlantel[cat]) ? nuevoPlantel[cat] : [];
    });
}

// 1. Carga inmediata desde caché local antes de renderizar cualquier vista
try {
    const plantelGuardado = JSON.parse(localStorage.getItem('goat_jugadores_data'));
    if (plantelGuardado) aplicarPlantelEnMemoria(plantelGuardado);
} catch (e) {}

// 2. Sincronización en tiempo real con Firebase (Plantel)
if (typeof firebase !== 'undefined') {
    firebase.database().ref('goat_jugadores').on('value', (snap) => {
        const val = snap.val();
        if (val) {
            aplicarPlantelEnMemoria(val);
            try {
                localStorage.setItem('goat_jugadores_data', JSON.stringify(JUGADORES_GOAT));
            } catch (e) {}
            if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('goat-jugadores-actualizados', { detail: JUGADORES_GOAT }));
            }
        }
    });
}

const GRILLAS_AUTOMATICAS = {
    grilla_22_ago: [
        { id: 18, dia: "sabado", hora: "09:00", pos: 1 }, { id: 6, dia: "sabado", hora: "09:00", pos: 2 },
        { id: 9, dia: "sabado", hora: "10:30", pos: 1 },  { id: 8, dia: "sabado", hora: "10:30", pos: 2 },
        { id: 15, dia: "sabado", hora: "12:00", pos: 1 }, { id: 10, dia: "sabado", hora: "12:00", pos: 2 },
        { id: 11, dia: "sabado", hora: "13:30", pos: 1 }, { id: 23, dia: "sabado", hora: "13:30", pos: 2 },
        { id: 1, dia: "sabado", hora: "15:00", pos: 1 },  { id: 25, dia: "sabado", hora: "15:00", pos: 2 },
        { id: 13, dia: "sabado", hora: "16:30", pos: 1 }, { id: 4, dia: "sabado", hora: "16:30", pos: 2 },
        { id: 2, dia: "sabado", hora: "17:45", pos: 1 },  { id: 26, dia: "sabado", hora: "17:45", pos: 2 },
        { id: 21, dia: "domingo", hora: "09:00", pos: 1 }, { id: 22, dia: "domingo", hora: "09:00", pos: 2 },
        { id: 12, dia: "domingo", hora: "10:30", pos: 1 }, { id: 24, dia: "domingo", hora: "10:30", pos: 2 },
        { id: 7, dia: "domingo", hora: "12:00", pos: 1 },  { id: 14, dia: "domingo", hora: "12:00", pos: 2 },
        { id: 3, dia: "domingo", hora: "13:30", pos: 1 },  { id: 19, dia: "domingo", hora: "13:30", pos: 2 },
        { id: 20, dia: "domingo", hora: "15:00", pos: 1 }, { id: 5, dia: "domingo", hora: "15:00", pos: 2 },
        { id: 17, dia: "domingo", hora: "16:30", pos: 1 }, { id: 16, dia: "domingo", hora: "16:30", pos: 2 }
    ],
    grilla_29_ago: [
        { id: 13, dia: "sabado", hora: "09:00", pos: 1 }, { id: 4, dia: "sabado", hora: "09:00", pos: 2 },
        { id: 26, dia: "sabado", hora: "10:30", pos: 1 }, { id: 2, dia: "sabado", hora: "10:30", pos: 2 },
        { id: 20, dia: "sabado", hora: "12:00", pos: 1 }, { id: 24, dia: "sabado", hora: "12:00", pos: 2 },
        { id: 23, dia: "sabado", hora: "13:30", pos: 1 }, { id: 14, dia: "sabado", hora: "13:30", pos: 2 },
        { id: 15, dia: "sabado", hora: "15:00", pos: 1 }, { id: 16, dia: "sabado", hora: "15:00", pos: 2 },
        { id: 6, dia: "sabado", hora: "16:30", pos: 1 },  { id: 18, dia: "sabado", hora: "16:30", pos: 2 },
        { id: 9, dia: "sabado", hora: "17:45", pos: 1 },  { id: 1, dia: "sabado", hora: "17:45", pos: 2 },
        { id: 11, dia: "domingo", hora: "09:00", pos: 1 }, { id: 25, dia: "domingo", hora: "09:00", pos: 2 },
        { id: 17, dia: "domingo", hora: "10:30", pos: 1 }, { id: 22, dia: "domingo", hora: "10:30", pos: 2 },
        { id: 5, dia: "domingo", hora: "12:00", pos: 1 },  { id: 19, dia: "domingo", hora: "12:00", pos: 2 },
        { id: 3, dia: "domingo", hora: "13:30", pos: 1 },  { id: 7, dia: "domingo", hora: "13:30", pos: 2 },
        { id: 21, dia: "domingo", hora: "15:00", pos: 1 }, { id: 12, dia: "domingo", hora: "15:00", pos: 2 },
        { id: 8, dia: "domingo", hora: "16:30", pos: 1 },  { id: 10, dia: "domingo", hora: "16:30", pos: 2 }
    ],
    grilla_5_sep: [
        { id: 1, dia: "sabado", hora: "09:00", pos: 1 },  { id: 19, dia: "sabado", hora: "09:00", pos: 2 },
        { id: 25, dia: "sabado", hora: "10:30", pos: 1 }, { id: 13, dia: "sabado", hora: "10:30", pos: 2 },
        { id: 23, dia: "sabado", hora: "12:00", pos: 1 }, { id: 21, dia: "sabado", hora: "12:00", pos: 2 },
        { id: 18, dia: "sabado", hora: "13:30", pos: 1 }, { id: 11, dia: "sabado", hora: "13:30", pos: 2 },
        { id: 15, dia: "sabado", hora: "15:00", pos: 1 }, { id: 24, dia: "sabado", hora: "15:00", pos: 2 },
        { id: 2, dia: "sabado", hora: "16:30", pos: 1 },  { id: 26, dia: "sabado", hora: "16:30", pos: 2 },
        { id: 4, dia: "sabado", hora: "17:45", pos: 1 },  { id: 17, dia: "sabado", hora: "17:45", pos: 2 },
        { id: 10, dia: "domingo", hora: "09:00", pos: 1 }, { id: 8, dia: "domingo", hora: "09:00", pos: 2 },
        { id: 7, dia: "domingo", hora: "10:30", pos: 1 },  { id: 9, dia: "domingo", hora: "10:30", pos: 2 },
        { id: 5, dia: "domingo", hora: "12:00", pos: 1 },  { id: 3, dia: "domingo", hora: "12:00", pos: 2 },
        { id: 6, dia: "domingo", hora: "13:30", pos: 1 },  { id: 22, dia: "domingo", hora: "13:30", pos: 2 },
        { id: 14, dia: "domingo", hora: "15:00", pos: 1 }, { id: 16, dia: "domingo", hora: "15:00", pos: 2 },
        { id: 20, dia: "domingo", hora: "16:30", pos: 1 }, { id: 12, dia: "domingo", hora: "16:30", pos: 2 }
    ],
    grilla_19_sep: [
        { id: 26, dia: "sabado", hora: "09:00", pos: 1 }, { id: 23, dia: "sabado", hora: "09:00", pos: 2 },
        { id: 4, dia: "sabado", hora: "10:30", pos: 1 },  { id: 10, dia: "sabado", hora: "10:30", pos: 2 },
        { id: 6, dia: "sabado", hora: "12:00", pos: 1 },  { id: 11, dia: "sabado", hora: "12:00", pos: 2 },
        { id: 20, dia: "sabado", hora: "13:30", pos: 1 }, { id: 18, dia: "sabado", hora: "13:30", pos: 2 },
        { id: 1, dia: "sabado", hora: "15:00", pos: 1 },  { id: 9, dia: "sabado", hora: "15:00", pos: 2 },
        { id: 2, dia: "sabado", hora: "16:30", pos: 1 },  { id: 8, dia: "sabado", hora: "16:30", pos: 2 },
        { id: 15, dia: "sabado", hora: "17:45", pos: 1 }, { id: 13, dia: "sabado", hora: "17:45", pos: 2 },
        { id: 16, dia: "domingo", hora: "09:00", pos: 1 }, { id: 17, dia: "domingo", hora: "09:00", pos: 2 },
        { id: 7, dia: "domingo", hora: "10:30", pos: 1 },  { id: 14, dia: "domingo", hora: "10:30", pos: 2 },
        { id: 3, dia: "domingo", hora: "12:00", pos: 1 },  { id: 22, dia: "domingo", hora: "12:00", pos: 2 },
        { id: 5, dia: "domingo", hora: "13:30", pos: 1 },  { id: 19, dia: "domingo", hora: "13:30", pos: 2 },
        { id: 21, dia: "domingo", hora: "15:00", pos: 1 }, { id: 24, dia: "domingo", hora: "15:00", pos: 2 },
        { id: 12, dia: "domingo", hora: "16:30", pos: 1 }, { id: 25, dia: "domingo", hora: "16:30", pos: 2 }
    ],
    grilla_26_sep: [
        { id: 17, dia: "sabado", hora: "09:00", pos: 1 }, { id: 1, dia: "sabado", hora: "09:00", pos: 2 },
        { id: 4, dia: "sabado", hora: "10:30", pos: 1 },  { id: 18, dia: "sabado", hora: "10:30", pos: 2 },
        { id: 26, dia: "sabado", hora: "12:00", pos: 1 }, { id: 24, dia: "sabado", hora: "12:00", pos: 2 },
        { id: 2, dia: "sabado", hora: "13:30", pos: 1 },  { id: 15, dia: "sabado", hora: "13:30", pos: 2 },
        { id: 19, dia: "sabado", hora: "15:00", pos: 1 }, { id: 13, dia: "sabado", hora: "15:00", pos: 2 },
        { id: 25, dia: "sabado", hora: "16:30", pos: 1 }, { id: 21, dia: "sabado", hora: "16:30", pos: 2 },
        { id: 11, dia: "sabado", hora: "17:45", pos: 1 }, { id: 23, dia: "sabado", hora: "17:45", pos: 2 },
        { id: 20, dia: "domingo", hora: "09:00", pos: 1 }, { id: 16, dia: "domingo", hora: "09:00", pos: 2 },
        { id: 14, dia: "domingo", hora: "10:30", pos: 1 }, { id: 12, dia: "domingo", hora: "10:30", pos: 2 },
        { id: 3, dia: "domingo", hora: "12:00", pos: 1 },  { id: 22, dia: "domingo", hora: "12:00", pos: 2 },
        { id: 6, dia: "domingo", hora: "13:30", pos: 1 },  { id: 5, dia: "domingo", hora: "13:30", pos: 2 },
        { id: 8, dia: "domingo", hora: "15:00", pos: 1 },  { id: 7, dia: "domingo", hora: "15:00", pos: 2 },
        { id: 10, dia: "domingo", hora: "16:30", pos: 1 }, { id: 9, dia: "domingo", hora: "16:30", pos: 2 }
    ],
    grilla_3_oct: [
        { id: 16, dia: "sabado", hora: "09:00", pos: 1 }, { id: 15, dia: "sabado", hora: "09:00", pos: 2 },
        { id: 14, dia: "sabado", hora: "10:30", pos: 1 }, { id: 17, dia: "sabado", hora: "10:30", pos: 2 },
        { id: 20, dia: "sabado", hora: "12:00", pos: 1 }, { id: 1, dia: "sabado", hora: "12:00", pos: 2 },
        { id: 23, dia: "sabado", hora: "13:30", pos: 1 }, { id: 24, dia: "sabado", hora: "13:30", pos: 2 },
        { id: 25, dia: "sabado", hora: "15:00", pos: 1 }, { id: 9, dia: "sabado", hora: "15:00", pos: 2 },
        { id: 13, dia: "sabado", hora: "16:30", pos: 1 }, { id: 6, dia: "sabado", hora: "16:30", pos: 2 },
        { id: 8, dia: "sabado", hora: "17:45", pos: 1 },  { id: 18, dia: "sabado", hora: "17:45", pos: 2 },
        { id: 26, dia: "domingo", hora: "09:00", pos: 1 }, { id: 10, dia: "domingo", hora: "09:00", pos: 2 },
        { id: 12, dia: "domingo", hora: "10:30", pos: 1 }, { id: 3, dia: "domingo", hora: "10:30", pos: 2 },
        { id: 4, dia: "domingo", hora: "12:00", pos: 1 },  { id: 2, dia: "domingo", hora: "12:00", pos: 2 },
        { id: 11, dia: "domingo", hora: "13:30", pos: 1 }, { id: 21, dia: "domingo", hora: "13:30", pos: 2 },
        { id: 22, dia: "domingo", hora: "15:00", pos: 1 }, { id: 5, dia: "domingo", hora: "15:00", pos: 2 },
        { id: 7, dia: "domingo", hora: "16:30", pos: 1 },  { id: 19, dia: "domingo", hora: "16:30", pos: 2 }
    ],
    grilla_10_oct: [
        { id: 13, dia: "sabado", hora: "09:00", pos: 1 }, { id: 14, dia: "sabado", hora: "09:00", pos: 2 },
        { id: 15, dia: "sabado", hora: "10:30", pos: 1 }, { id: 16, dia: "sabado", hora: "10:30", pos: 2 },
        { id: 17, dia: "sabado", hora: "12:00", pos: 1 }, { id: 18, dia: "sabado", hora: "12:00", pos: 2 },
        { id: 19, dia: "sabado", hora: "13:30", pos: 1 }, { id: 20, dia: "sabado", hora: "13:30", pos: 2 },
        { id: 21, dia: "sabado", hora: "15:00", pos: 1 }, { id: 1, dia: "sabado", hora: "15:00", pos: 2 },
        { id: 23, dia: "sabado", hora: "16:30", pos: 1 }, { id: 24, dia: "sabado", hora: "16:30", pos: 2 },
        { id: 25, dia: "sabado", hora: "17:45", pos: 1 }, { id: 26, dia: "sabado", hora: "17:45", pos: 2 },
        { id: 22, dia: "domingo", hora: "09:00", pos: 1 }, { id: 2, dia: "domingo", hora: "09:00", pos: 2 },
        { id: 3, dia: "domingo", hora: "10:30", pos: 1 },  { id: 4, dia: "domingo", hora: "10:30", pos: 2 },
        { id: 5, dia: "domingo", hora: "12:00", pos: 1 },  { id: 6, dia: "domingo", hora: "12:00", pos: 2 },
        { id: 7, dia: "domingo", hora: "13:30", pos: 1 },  { id: 8, dia: "domingo", hora: "13:30", pos: 2 },
        { id: 9, dia: "domingo", hora: "15:00", pos: 1 },  { id: 10, dia: "domingo", hora: "15:00", pos: 2 },
        { id: 11, dia: "domingo", hora: "16:30", pos: 1 }, { id: 12, dia: "domingo", hora: "16:30", pos: 2 }
    ]
};

// Sincronización dinámica de Grillas con Firebase (goat_grillas)
const GRILLAS_BASE = JSON.parse(JSON.stringify(GRILLAS_AUTOMATICAS));

function aplicarGrillasEnMemoria(nuevasGrillas) {
    if (!nuevasGrillas || typeof nuevasGrillas !== 'object') return;
    Object.keys(GRILLAS_AUTOMATICAS).forEach(k => delete GRILLAS_AUTOMATICAS[k]);
    Object.entries(nuevasGrillas).forEach(([k, v]) => {
        if (Array.isArray(v)) GRILLAS_AUTOMATICAS[k] = v;
    });
}

try {
    const grillasCache = JSON.parse(localStorage.getItem('goat_grillas_data'));
    if (grillasCache && Object.keys(grillasCache).length > 0) {
        aplicarGrillasEnMemoria(grillasCache);
    }
} catch (e) {}

if (typeof firebase !== 'undefined') {
    firebase.database().ref('goat_grillas').on('value', (snap) => {
        const val = snap.val();
        if (val) {
            aplicarGrillasEnMemoria(val);
            try {
                localStorage.setItem('goat_grillas_data', JSON.stringify(GRILLAS_AUTOMATICAS));
            } catch (e) {}
        } else {
            aplicarGrillasEnMemoria(GRILLAS_BASE);
            try {
                localStorage.removeItem('goat_grillas_data');
            } catch (e) {}
        }
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('goat-grillas-actualizadas', { detail: GRILLAS_AUTOMATICAS }));
        }
    });
}

// Extrae todos los partidos disputados (Regular + Playoff) en un formato plano y normalizado
function extraerHistorialPartidos(torneoData, playoffData) {
    const historial = [];
    const hoy = new Date();

    // 1. Fase Regular
    (torneoData?.fechas || []).forEach((fecha, fIdx) => {
        if (!fecha?.partidos) return;
        if (fecha.fechaCalendario && new Date(fecha.fechaCalendario + "T23:59:59") > hoy) return;

        fecha.partidos.forEach(p => {
            const key = `${fIdx}-${p.id}`;
            const est = torneoData.estadoPartidos?.[key] || {};
            const esWO = Boolean(p.wo);
            const finalizado = est.estado === 'finalizado' || fecha.isClosed || torneoData.resultados?.hasOwnProperty(key) || esWO;

            if (!finalizado || (!p.jugadores?.length && !esWO)) return;

            const pDef = PARTIDOS.find(item => item.id === p.id) || {};
            const ganado = p.wo === 'goat'
                ? true
                : (p.wo === 'rival' || p.wo === true)
                    ? false
                    : Boolean(torneoData.resultados?.[key]);
            const esBonus = fecha.partidoBonus === p.id;

            historial.push({
                fase: 'regular',
                instancia: `Fecha ${fecha.numero || fIdx + 1}`,
                rival: fecha.rival || 'Rival',
                partidoId: p.id,
                tipo: pDef.tipo || p.tipo,
                grupo: pDef.grupo || 'otros',
                numJugadores: pDef.numJugadores || p.jugadores?.length || 0,
                jugadores: p.jugadores || [],
                ganado,
                esWO,
                esBonus,
                puntosAportados: ganado ? (esBonus ? 20 : 10) : 0,
                puntosCedidos: !ganado ? (esBonus ? 20 : 10) : 0,
                parcial: est.parciales || null,
                dia: p.dia || null,
                horario: p.horario || null
            });
        });
    });

    // 2. Play-Offs
    Object.entries(playoffData || {}).forEach(([cruceId, cruce]) => {
        if (cruceId === 'grillas_config' || !cruce?.partidos) return;

        const rivalPlayoff = cruce.equipo1 && cruce.equipo2
            ? (cruce.equipo1 === 'GOAT' ? cruce.equipo2 : cruce.equipo1)
            : (cruce.ganador && cruce.ganador !== 'GOAT' ? cruce.ganador : cruceId);

        Object.entries(cruce.partidos).forEach(([pIdStr, pData]) => {
            const esWO = pData?.resultado === 'wo_ganado' || pData?.resultado === 'wo_perdido' || Boolean(pData?.wo);
            if (pData?.estado !== 'finalizado' || !pData.resultado || (!pData.jugadores?.length && !esWO)) return;

            const pId = parseInt(pIdStr, 10);
            const pDef = PARTIDOS.find(item => item.id === pId) || {};
            const ganado = pData.resultado === 'ganado' || pData.resultado === 'wo_ganado';
            const esBonus = cruce.partidoBonus === pId;

            historial.push({
                fase: 'playoff',
                instancia: cruceId.replace('_', ' ').toUpperCase(),
                rival: rivalPlayoff,
                partidoId: pId,
                tipo: pDef.tipo || '',
                grupo: pDef.grupo || 'otros',
                numJugadores: pDef.numJugadores || pData.jugadores?.length || 0,
                jugadores: pData.jugadores || [],
                ganado,
                esWO,
                esBonus,
                puntosAportados: ganado ? (esBonus ? 20 : 10) : 0,
                puntosCedidos: !ganado ? (esBonus ? 20 : 10) : 0,
                parcial: pData.parciales || null,
                dia: pData.dia || null,
                horario: pData.horario || null
            });
        });
    });

    return historial;
}