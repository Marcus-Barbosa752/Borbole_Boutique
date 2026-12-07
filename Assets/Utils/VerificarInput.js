import { Normalizar } from "./Texto.js"

export function VerificarInput(Valor, Minimo = 0) {
    const Texto = String(Valor ?? "").trim()
    return Texto.length >= Minimo
}

export function CampoContemTermo(Campo, Termo) {
    return Normalizar(Campo).includes(Normalizar(Termo))
}
