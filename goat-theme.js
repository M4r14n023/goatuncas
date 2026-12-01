// goat-theme.js - Motor Dinámico de Paleta (GOAT + Roland Garros) y Etiquetas de Edición

const PALETA_GOAT_RG = {
    obsidian: {
        nombre: "Negro Obsidiana",
        gama: ["#09090b", "#141414", "#1a1a1a", "#27272a", "#3f3f46"]
    },
    gold: {
        nombre: "Dorado Campeón",
        gama: ["#785a12", "#a67c1e", "#c5a572", "#d4af37", "#f3d97e"]
    },
    clay: {
        nombre: "Polvo de Ladrillo",
        gama: ["#6c240c", "#9a3412", "#c2410c", "#d9531e", "#fb923c"]
    },
    rg_green: {
        nombre: "Verde Roland Garros",
        gama: ["#022c22", "#064e3b", "#004d38", "#047857", "#10b981"]
    },
    chalk: {
        nombre: "Blanco Cal y Arena",
        gama: ["#cbd5e1", "#e2e8f0", "#f1f5f9", "#f8fafc", "#ffffff"]
    }
};

const PRESETS_EDICION = [
    {
        id: "clasico_goat",
        nombre: "Clásico GOAT (Negro & Dorado)",
        bgStart: "#1a1a1a",
        bgEnd: "#2d2416",
        headerStart: "#1a1a1a",
        headerEnd: "#2d2416",
        primary: "#1e3c72",
        accent: "#d4af37",
        accentText: "#1a1a1a",
        surface: "#ffffff"
    },
    {
        id: "roland_garros",
        nombre: "Roland Garros (Verde & Polvo)",
        bgStart: "#022c22",
        bgEnd: "#004d38",
        headerStart: "#022c22",
        headerEnd: "#064e3b",
        primary: "#004d38",
        accent: "#d9531e",
        accentText: "#ffffff",
        surface: "#f8fafc"
    },
    {
        id: "noche_paris",
        nombre: "Noche en París (Negro & Polvo de Ladrillo)",
        bgStart: "#141414",
        bgEnd: "#6c240c",
        headerStart: "#09090b",
        headerEnd: "#9a3412",
        primary: "#9a3412",
        accent: "#d4af37",
        accentText: "#141414",
        surface: "#ffffff"
    },
    {
        id: "philippe_chatrier",
        nombre: "Philippe Chatrier (Verde RG & Oro)",
        bgStart: "#022c22",
        bgEnd: "#1a1a1a",
        headerStart: "#004d38",
        headerEnd: "#022c22",
        primary: "#047857",
        accent: "#d4af37",
        accentText: "#141414",
        surface: "#f8fafc"
    },
    {
        id: "final_domingo",
        nombre: "Final de Domingo (Terracota & Crema)",
        bgStart: "#7c2d12",
        bgEnd: "#c2410c",
        headerStart: "#1a1a1a",
        headerEnd: "#7c2d12",
        primary: "#c2410c",
        accent: "#f3d97e",
        accentText: "#1a1a1a",
        surface: "#ffffff"
    }
];

const TEMA_POR_DEFECTO = {
    versionTag: "V3",
    edicionNombre: "Edición 3",
    subtitulo: "Interclubes UNCAS",
    presetId: "clasico_goat",
    bgStart: "#1a1a1a",
    bgEnd: "#2d2416",
    headerStart: "#1a1a1a",
    headerEnd: "#2d2416",
    primary: "#1e3c72",
    accent: "#d4af37",
    accentText: "#1a1a1a",
    surface: "#ffffff"
};

let GOAT_TEMA_ACTUAL = { ...TEMA_POR_DEFECTO };

function aplicarTemaVisual(config) {
    if (!config || typeof config !== "object") return;
    GOAT_TEMA_ACTUAL = { ...TEMA_POR_DEFECTO, ...config };

    const root = document.documentElement;
    root.style.setProperty("--goat-bg-start", GOAT_TEMA_ACTUAL.bgStart);
    root.style.setProperty("--goat-bg-end", GOAT_TEMA_ACTUAL.bgEnd);
    root.style.setProperty("--goat-header-start", GOAT_TEMA_ACTUAL.headerStart);
    root.style.setProperty("--goat-header-end", GOAT_TEMA_ACTUAL.headerEnd);
    root.style.setProperty("--goat-primary", GOAT_TEMA_ACTUAL.primary);
    root.style.setProperty("--goat-accent", GOAT_TEMA_ACTUAL.accent);
    root.style.setProperty("--goat-accent-text", GOAT_TEMA_ACTUAL.accentText);
    root.style.setProperty("--goat-surface", GOAT_TEMA_ACTUAL.surface);

    let styleTag = document.getElementById("goat-dynamic-theme");
    if (!styleTag) {
        styleTag = document.createElement("style");
        styleTag.id = "goat-dynamic-theme";
        document.head.appendChild(styleTag);
    }

    styleTag.textContent = `
        body {
            background: linear-gradient(135deg, var(--goat-bg-start) 0%, var(--goat-bg-end) 100%) !important;
        }
        .container, .app-container {
            background: var(--goat-surface) !important;
        }
        .header, .goat-main-header {
            background: linear-gradient(135deg, var(--goat-header-start) 0%, var(--goat-header-end) 100%) !important;
            border-bottom-color: var(--goat-accent) !important;
        }
        .header h1, .goat-main-header h1 {
            color: var(--goat-accent) !important;
        }
        .tab.active {
            border-bottom: 3px solid var(--goat-accent) !important;
        }
        .btn-primary, .btn-gold {
            background: var(--goat-accent) !important;
            color: var(--goat-accent-text) !important;
        }
        .date-header, .modal-header, .modal-title, .match-type {
            color: var(--goat-primary) !important;
        }
        .cat-header {
            background: var(--goat-primary) !important;
        }
    `;

    actualizarEtiquetasEdicionDOM();

    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("goat-tema-actualizado", { detail: GOAT_TEMA_ACTUAL }));
    }
}

function actualizarEtiquetasEdicionDOM() {
    if (typeof document === "undefined" || !document.body) return;
    const vTag = GOAT_TEMA_ACTUAL.versionTag || "V3";
    const edNombre = GOAT_TEMA_ACTUAL.edicionNombre || "Edición 3";
    const sub = GOAT_TEMA_ACTUAL.subtitulo || "Interclubes UNCAS";

    document.querySelectorAll("[data-goat-version]").forEach(el => { el.textContent = vTag; });
    document.querySelectorAll("[data-goat-edicion]").forEach(el => { el.textContent = edNombre; });
    document.querySelectorAll("[data-goat-subtitulo]").forEach(el => { el.textContent = sub; });

    // Reemplaza automáticamente etiquetas textuales de edición en encabezados y títulos
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
        const parentTag = node.parentElement?.tagName;
        if (parentTag === "SCRIPT" || parentTag === "STYLE" || parentTag === "INPUT" || parentTag === "TEXTAREA") continue;
        if (/\bV\d+\b/.test(node.nodeValue)) {
            node.nodeValue = node.nodeValue.replace(/\bV\d+\b/g, vTag);
        }
        if (/Edición\s+\d+/i.test(node.nodeValue)) {
            node.nodeValue = node.nodeValue.replace(/Edición\s+\d+/gi, edNombre);
        }
    }
}

// 1. Hidratación inmediata desde caché local (evita parpadeos al abrir)
try {
    const temaCache = JSON.parse(localStorage.getItem("goat_apariencia_data"));
    if (temaCache) aplicarTemaVisual(temaCache);
    else aplicarTemaVisual(TEMA_POR_DEFECTO);
} catch (e) {
    aplicarTemaVisual(TEMA_POR_DEFECTO);
}

// 2. Reaplicar etiquetas cuando React termina de renderizar
if (typeof window !== "undefined") {
    window.addEventListener("DOMContentLoaded", () => {
        setTimeout(actualizarEtiquetasEdicionDOM, 250);
        setTimeout(actualizarEtiquetasEdicionDOM, 900);
    });
}

// 3. Sincronización en vivo con Firebase para todos los usuarios
if (typeof firebase !== "undefined") {
    firebase.database().ref("goat_apariencia").on("value", (snap) => {
        const val = snap.val();
        if (val) {
            aplicarTemaVisual(val);
            try {
                localStorage.setItem("goat_apariencia_data", JSON.stringify(val));
            } catch (e) {}
        }
    });
}