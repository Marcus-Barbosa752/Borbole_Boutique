export function Normalizar(Texto = "") {
    return String(Texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()
}

export function EscaparHTML(Valor = "") {
    return String(Valor).replace(/[&<>"']/g, (Caractere) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[Caractere])
}
