import { ConverterPreco, FormatarPreco } from "../Utils/Preco.js"

export const TELEFONE_ATENDIMENTO = "555571993359371"

export function AbrirWhatsApp(Mensagem, Telefone = TELEFONE_ATENDIMENTO) {
    const Numero = String(Telefone).replace(/\D/g, "")
    if (!Numero) return
    window.open(`https://wa.me/${Numero}?text=${encodeURIComponent(Mensagem)}`, "_blank", "noopener,noreferrer")
}

export function MensagemProduto(Produto) {
    return ["Olá Shirley! Gostaria de comprar este produto.", "", "*PEDIDO DE COMPRA*", "", `*${Produto.Titulo || "Produto"}*`, `ID: ${Produto.Id ?? "—"}`, `Preço: R$ ${FormatarPreco(ConverterPreco(Produto.Preco))}`, "", "Aguardo o retorno. Obrigada!"].join("\n")
}

export function MensagemCarrinho(Itens, Variacoes, Produtos) {
    let Total = 0
    const Linhas = [...Itens.entries()].map(([Index, Quantidade]) => {
        const Produto = Produtos[Index]
        if (!Produto) return null
        const Preco = ConverterPreco(Produto.Preco)
        const Subtotal = Preco * Quantidade
        const Opcao = Variacoes.get(Index) || {}
        Total += Subtotal
        return [`*${Produto.Titulo || "Produto"}*`, `Tipo: ${Produto.Tipo || "Produto"}`, `ID: ${Produto.Id ?? "—"}`, `Quantidade: ${Quantidade}`, Opcao.Tamanho ? `Tamanho: ${Opcao.Tamanho}` : "", Opcao.Cor ? `Cor: ${Opcao.Cor}` : "", `Valor unitário: R$ ${FormatarPreco(Preco)}`, `Subtotal: R$ ${FormatarPreco(Subtotal)}`, ""].filter(Boolean).join("\n")
    }).filter(Boolean)

    if (!Linhas.length) return null
    return ["Olá Shirley! Gostaria de fazer um pedido.", "", "*RESUMO DO PEDIDO*", "", ...Linhas, "--------------------------", `*TOTAL: R$ ${FormatarPreco(Total)}*`, "--------------------------", "", "Aguardo o retorno. Obrigada!"].join("\n")
}
