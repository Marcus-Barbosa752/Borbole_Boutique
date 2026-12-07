export function ConverterPreco(Preco) {
    if (typeof Preco === "number") return Number.isFinite(Preco) ? Preco : 0
    const Texto = String(Preco ?? "0").trim().replace(/R\$\s?/gi, "").replace(/\s/g, "")
    const Normalizado = Texto.includes(",")
        ? Texto.replace(/\./g, "").replace(",", ".")
        : Texto
    const Valor = Number(Normalizado.replace(/[^\d.-]/g, ""))
    return Number.isFinite(Valor) ? Valor : 0
}

export function FormatarPreco(Valor) {
    return Number(Valor || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
