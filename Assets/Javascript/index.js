import { Produto } from "../Functions/Api.js"
import { Produtos } from "../Utils/Card.js"
import { Card } from "../Components/CardCarrinho.js"

const InsertProduct = document.getElementById("InsertProduct")
const InserirProduto = document.querySelector(".InserirProduto")
const CampoBusca = document.querySelector(".campo-busca input")
const BotoesFiltro = document.querySelectorAll(".FilterSearch nav button")
const ModalCarrinho = document.querySelector(".ModalCarrinho")
const BtnToggleSacola = document.getElementById("BtnToggleSacola")
const ContadorModal = document.querySelector(".ModalCarrinho > h4 span")
const TotalCarrinho = document.querySelector(".ModalCarrinho .Informacoes h3")
const BtnEnviarSacola = document.getElementById("BtnEnviarSacola")


let ListaProdutos = []
let FiltroAtual = "Tudo"
const Carrinho = new Map()
const Telefone = "555571993359371"

function Normalizar(Texto = "") {
    return String(Texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()
}

function ConverterPreco(Preco) {
    const Valor = Number(String(Preco ?? "0").replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, ""))
    return Number.isFinite(Valor) ? Valor : 0
}

function FormatarPreco(Valor) {
    return Valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function ProdutoPertenceAoFiltro(Produto, Filtro) {
    if (Filtro === "Tudo") return true

    const Tipo = Normalizar(Produto.Filtro)
    const Categoria = Normalizar(Filtro).toLowerCase()

    if (Categoria === "bijuteria") return Tipo.includes("bijuteria") || Tipo.includes("joia")
    if (Categoria === "vestido" || Categoria === "camisa") {
        return Tipo === Categoria || Tipo === "roupa" || Tipo.includes(Categoria)
    }

    return Tipo.includes(Categoria)
}

function RenderizarProdutos() {
    const Termo = Normalizar(CampoBusca.value)
    const Encontrados = ListaProdutos
        .map((Produto, Index) => ({ Produto, Index }))
        .filter(({ Produto }) => {
            const CorrespondeCategoria = ProdutoPertenceAoFiltro(Produto, FiltroAtual)
            const CorrespondeBusca = !Termo ||
                Normalizar(Produto.Titulo).includes(Termo) ||
                Normalizar(Produto.Id).includes(Termo)
            return CorrespondeCategoria && CorrespondeBusca
        })

    InsertProduct.innerHTML = Encontrados.map(({ Produto, Index }) => Produtos({
        Imagem: Produto.Modelo || "Assets/Images/Sem roupa.png",
        Titulo: Produto.Titulo || "Sem título",
        Preco: Produto.Preco || "00,00",
        Id: Produto.Id ?? "—",
        Index
    })).join("")

    if (Encontrados.length === 0) {
        InsertProduct.innerHTML = '<p class="ProdutosVazios">Nenhum produto encontrado.</p>'
    }
}

function RenderizarCarrinho() {
    let QuantidadeTotal = 0
    let ValorTotal = 0

    InserirProduto.innerHTML = [...Carrinho.entries()].map(([Index, Quantidade]) => {
        const Produto = ListaProdutos[Index]
        if (!Produto) return ""
        QuantidadeTotal += Quantidade
        ValorTotal += ConverterPreco(Produto.Preco) * Quantidade
        return Card({
            Modelo: Produto.Modelo || "Assets/Images/Sem roupa.png",
            Titulo: Produto.Titulo || "Sem título",
            Preco: FormatarPreco(ConverterPreco(Produto.Preco)),
            Quantidade,
            Index
        })
    }).join("")

    if (QuantidadeTotal === 0) {
        InserirProduto.innerHTML = '<p class="CarrinhoVazio">Sua sacola está vazia.</p>'
    }

    ContadorModal.textContent = QuantidadeTotal
    BtnToggleSacola.querySelector("span").textContent = `Sacola (${QuantidadeTotal})`
    TotalCarrinho.textContent = `Total ${FormatarPreco(ValorTotal)}`
}

function AlternarCarrinho() {
    const Aberto = ModalCarrinho.classList.contains("slide-left")
    ModalCarrinho.classList.toggle("slide-left", !Aberto)
    ModalCarrinho.classList.toggle("slider-right", Aberto)
}

function AdicionarAoCarrinho(Index) {
    const Produto = ListaProdutos[Index]

    if (!Produto) return

    const QuantidadeAtual = Carrinho.get(Index) || 0
    const EstoqueDisponivel = Number(Produto.Quantidade) || 0

    if (QuantidadeAtual >= EstoqueDisponivel) {
        alert(`Estoque máximo atingido!\n\nProduto: ${Produto.Titulo}\nDisponível: ${EstoqueDisponivel} unidades.`)
        return
    }

    Carrinho.set(Index, QuantidadeAtual + 1)
    RenderizarCarrinho()
}

function ComprarProduto(Index) {
    const Produto = ListaProdutos[Index]

    if (!Produto) {
        alert("Produto não encontrado!")
        return
    }

    const Preco = ConverterPreco(Produto.Preco)

    const Mensagem = [
        "Olá Shirley! Gostaria de comprar este produto.",
        "",
        "*PEDIDO DE COMPRA*",
        "",
        `*${Produto.Titulo}*`,
        `ID: ${Produto.Id}`,
        `Preço: R$ ${FormatarPreco(Preco)}`,
        "",
        "Aguardo o retorno. Obrigada!"
    ].join("\n")

    const LinkWhatsapp = `https://wa.me/${Telefone}?text=${encodeURIComponent(Mensagem)}`
    window.open(LinkWhatsapp, "_blank")
}

InsertProduct.addEventListener("click", (Evento) => {
    const AcaoAdd = Evento.target.closest('[data-action="add"]')
    const AcaoCompra = Evento.target.closest('[data-action="compra"]')

    // Adicionar ao carrinho
    if (AcaoAdd) {
        Evento.stopPropagation()
        AdicionarAoCarrinho(Number(AcaoAdd.dataset.productIndex))
        return
    }

    // Comprar produto individual
    if (AcaoCompra) {
        Evento.stopPropagation()
        ComprarProduto(Number(AcaoCompra.dataset.productIndex))
        return
    }

    // Clique no card: reservado para outra função
    alert("ok")
})

InsertProduct.addEventListener("keydown", (Evento) => {
    if ((Evento.key === "Enter" || Evento.key === " ") && Evento.target.matches('[data-action="add"]')) {
        Evento.preventDefault()
        AdicionarAoCarrinho(Number(Evento.target.dataset.productIndex))
    }
})

InserirProduto.addEventListener("click", (Evento) => {
    const Botao = Evento.target.closest("[data-action]")
    if (!Botao) return

    const Index = Number(Botao.dataset.productIndex)
    const Acao = Botao.dataset.action
    const Quantidade = Carrinho.get(Index) || 0

    if (Acao === "remove" || (Acao === "decrease" && Quantidade <= 1)) {
        Carrinho.delete(Index)
    } else if (Acao === "decrease") {
        Carrinho.set(Index, Quantidade - 1)
    } else if (Acao === "increase") {
        AdicionarAoCarrinho(Index)
        return
    }

    RenderizarCarrinho()
})

BotoesFiltro.forEach((Botao) => {
    Botao.addEventListener("click", () => {
        BotoesFiltro.forEach((Item) => Item.classList.remove("BtnFilterSearchActive"))
        Botao.classList.add("BtnFilterSearchActive")
        FiltroAtual = Botao.textContent.trim()
        RenderizarProdutos()
    })
})

CampoBusca.addEventListener("input", RenderizarProdutos)
BtnToggleSacola.addEventListener("click", AlternarCarrinho)

async function CarregarProdutos() {
    const Resposta = await Produto()

    if (!Resposta.Status) {
        InsertProduct.innerHTML = `<p class="ProdutosVazios">${Resposta.Mensagem}</p>`
        return
    }

    ListaProdutos = Resposta.Data
    RenderizarProdutos()
    RenderizarCarrinho()
}

BtnEnviarSacola.onclick = () => {
    if (Carrinho.size === 0) {
        alert("Sua sacola está vazia!")
        return
    }

    let ValorTotal = 0

    const Lista = [...Carrinho.entries()].map(([Index, Quantidade]) => {
        const Produto = ListaProdutos[Index]

        if (!Produto) return ""

        const Preco = ConverterPreco(Produto.Preco)
        const Subtotal = Preco * Quantidade

        ValorTotal += Subtotal

        return [
            `*${Produto.Titulo}*`,
            `ID: ${Produto.Id}`,
            `Quantidade: ${Quantidade}`,
            `Valor unitário: R$ ${FormatarPreco(Preco)}`,
            `Subtotal: R$ ${FormatarPreco(Subtotal)}`,
            ""
        ].join("\n")
    }).filter(Boolean)

    const Mensagem = [
        "Olá Shirley! Gostaria de fazer um pedido.",
        "",
        "*RESUMO DO PEDIDO*",
        "",
        ...Lista,
        "",
        "--------------------------",
        `*TOTAL: R$ ${FormatarPreco(ValorTotal)}*`,
        "--------------------------",
        "",
        "Aguardo o retorno. Obrigada!"
    ].join("\n")

    const LinkWhatsapp = `https://wa.me/${Telefone}?text=${encodeURIComponent(Mensagem)}`
    window.open(LinkWhatsapp, "_blank")
}

CarregarProdutos()
