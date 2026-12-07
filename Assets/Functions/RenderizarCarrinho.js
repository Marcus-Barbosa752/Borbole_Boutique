import { ConverterPreco, FormatarPreco } from "../Utils/Preco.js"
import { EscaparHTML } from "../Utils/Texto.js"
import { Card } from "../Components/CardCarrinho.js"

export function CriarRenderizadorCarrinho({ elementos, carrinho, produtos }) {
    function RenderizarSacola() {
        const Entradas = [...carrinho.Itens.entries()].filter(([Index]) => produtos()[Index])
        let QuantidadeTotal = 0
        let ValorTotal = 0

        if (!Entradas.length) {
            elementos.ProdutosSacola.innerHTML = '<p class="CarrinhoVazio">Sua sacola está vazia.</p>'
            elementos.ItensNotaFiscal.innerHTML = '<p class="NotaVazia">Nenhum produto adicionado.</p>'
        } else {
            elementos.ProdutosSacola.innerHTML = Entradas.map(([Index, Quantidade]) => {
                const Produto = produtos()[Index]
                const Preco = ConverterPreco(Produto.Preco)
                const Subtotal = Preco * Quantidade
                const Variacoes = carrinho.Variacoes.get(Index) || { Tamanho: Produto.Tamanhos?.[0] || "", Cor: Produto.Cores?.[0] || "" }
                QuantidadeTotal += Quantidade
                ValorTotal += Subtotal
                const Tamanhos = Array.isArray(Produto.Tamanhos) ? Produto.Tamanhos : []
                const Cores = Array.isArray(Produto.Cores) ? Produto.Cores : []
                const SeletorTamanho = Tamanhos.length ? `<label class="CampoVariacao">Tamanho<select data-action="variant-size" data-product-index="${Index}">${Tamanhos.map((Valor) => `<option value="${EscaparHTML(Valor)}" ${Variacoes.Tamanho === Valor ? "selected" : ""}>${EscaparHTML(Valor)}</option>`).join("")}</select></label>` : ""
                const SeletorCor = Cores.length ? `<label class="CampoVariacao">Cor<select data-action="variant-color" data-product-index="${Index}">${Cores.map((Valor) => `<option value="${EscaparHTML(Valor)}" ${Variacoes.Cor === Valor ? "selected" : ""}>${EscaparHTML(Valor)}</option>`).join("")}</select></label>` : ""
                return `<article class="CardCarrinhoSacola" data-cart-index="${Index}">
                    <div class="BgPeca"><img src="${EscaparHTML(Produto.Modelo || "Assets/Images/Sem roupa.png")}" alt="${EscaparHTML(Produto.Titulo || "Produto")}" loading="lazy"></div>
                    <div class="Informacoes"><h4><span class="TituloProdutoSacola">${EscaparHTML(Produto.Titulo || "Sem título")}</span><button type="button" class="icone-del-product-bag" data-action="remove" data-product-index="${Index}" aria-label="Remover produto"><img src="Assets/Images/Icon/trash-xmark.svg" alt=""></button></h4>
                    <div class="DadosProdutoSacola"><small>${EscaparHTML(Produto.Tipo || "Produto")} · ID: ${EscaparHTML(Produto.Id ?? "—")}</small><strong>R$ ${FormatarPreco(Preco)}</strong></div><div class="VariacoesProduto">${SeletorTamanho}${SeletorCor}</div>
                    <section><span class="SubtotalProduto">R$ ${FormatarPreco(Subtotal)}</span><div class="Count"><button type="button" data-action="decrease" data-product-index="${Index}" aria-label="Diminuir quantidade">−</button><span>${Quantidade}</span><button type="button" data-action="increase" data-product-index="${Index}" aria-label="Aumentar quantidade">+</button></div></section></div></article>`
            }).join("")

            elementos.ItensNotaFiscal.innerHTML = Entradas.map(([Index, Quantidade], Posicao) => {
                const Produto = produtos()[Index]
                const Variacoes = carrinho.Variacoes.get(Index) || {}
                const Subtotal = ConverterPreco(Produto.Preco) * Quantidade
                const Detalhes = [`Tipo: ${EscaparHTML(Produto.Tipo || "Produto")}`, `ID: ${EscaparHTML(Produto.Id ?? "—")}`, `Qtd.: ${Quantidade}`, Variacoes.Tamanho ? `Tam.: ${EscaparHTML(Variacoes.Tamanho)}` : "", Variacoes.Cor ? `Cor: ${EscaparHTML(Variacoes.Cor)}` : ""].filter(Boolean).join(" · ")
                return `<div class="NotaItem"><h5><span>${Posicao + 1}º ${EscaparHTML(Produto.Titulo || "Produto")}</span><span>R$ ${FormatarPreco(Subtotal)}</span></h5><p>${Detalhes}</p></div>`
            }).join("")
        }

        const Total = `R$ ${FormatarPreco(ValorTotal)}`
        elementos.SacolaQuantidade.textContent = `${QuantidadeTotal} ${QuantidadeTotal === 1 ? "item" : "itens"}`
        elementos.TotalNotaTopo.textContent = Total
        elementos.TotalNotaFinal.textContent = Total
    }

    function RenderizarCarrinho() {
        let QuantidadeTotal = 0
        let ValorTotal = 0
        elementos.InserirProduto.innerHTML = [...carrinho.Itens.entries()].map(([Index, Quantidade]) => {
            const Produto = produtos()[Index]
            if (!Produto) return ""
            QuantidadeTotal += Quantidade
            ValorTotal += ConverterPreco(Produto.Preco) * Quantidade
            return Card({ Modelo: Produto.Modelo || "Assets/Images/Sem roupa.png", Titulo: Produto.Titulo || "Sem título", Preco: FormatarPreco(ConverterPreco(Produto.Preco)), Quantidade, Index })
        }).join("")
        if (!QuantidadeTotal) elementos.InserirProduto.innerHTML = '<p class="CarrinhoVazio">Sua sacola está vazia.</p>'
        elementos.ContadorModal.textContent = QuantidadeTotal
        elementos.BtnToggleSacola.querySelector("span").textContent = `Sacola (${QuantidadeTotal})`
        elementos.TotalCarrinho.textContent = `Total ${FormatarPreco(ValorTotal)}`
        RenderizarSacola()
    }

    return { RenderizarCarrinho, RenderizarSacola }
}
