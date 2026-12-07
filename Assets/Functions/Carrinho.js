export function CriarCarrinho() {
    const Itens = new Map()
    const Variacoes = new Map()

    function adicionar(Index, Produto) {
        if (!Produto) return { ok: false, motivo: "nao-encontrado" }
        const Atual = Itens.get(Index) || 0
        const Estoque = Number(Produto.Quantidade)
        if (!Number.isFinite(Estoque) || Estoque <= Atual) return { ok: false, motivo: "estoque", estoque: Math.max(0, Estoque || 0) }
        Itens.set(Index, Atual + 1)
        if (!Variacoes.has(Index)) Variacoes.set(Index, { Tamanho: Produto.Tamanhos?.[0] || "", Cor: Produto.Cores?.[0] || "" })
        return { ok: true }
    }

    function diminuir(Index) {
        const Atual = Itens.get(Index) || 0
        if (Atual <= 1) return remover(Index)
        Itens.set(Index, Atual - 1)
    }

    function remover(Index) {
        Itens.delete(Index)
        Variacoes.delete(Index)
    }

    function atualizarVariacao(Index, Campo, Valor) {
        const Atual = Variacoes.get(Index) || {}
        Variacoes.set(Index, { ...Atual, [Campo]: Valor })
    }

    return { Itens, Variacoes, adicionar, diminuir, remover, atualizarVariacao }
}
