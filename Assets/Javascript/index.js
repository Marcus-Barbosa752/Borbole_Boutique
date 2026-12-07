import { Produto } from "../Functions/Api.js"
import { FiltrarProdutos } from "../Functions/Produtos.js"
import { CriarCarrinho } from "../Functions/Carrinho.js"
import { CriarRenderizadorCarrinho } from "../Functions/RenderizarCarrinho.js"
import { AbrirWhatsApp, MensagemProduto, MensagemCarrinho } from "../Functions/WhatsApp.js"
import { Produtos } from "../Utils/Card.js"
import { InicializarNavegacao } from "./Navegacao.js"
import { InicializarAjuda } from "./Ajuda.js"

const $ = (Seletor) => document.querySelector(Seletor)
const Elementos = {
    InsertProduct: $("#InsertProduct"), InserirProduto: $(".InserirProduto"), CampoBusca: $(".campo-busca input"),
    BotoesFiltro: [...document.querySelectorAll(".FilterSearch nav button")], ModalCarrinho: $(".ModalCarrinho"),
    BtnToggleSacola: $("#BtnToggleSacola"), ContadorModal: $(".ModalCarrinho > h4 span"),
    TotalCarrinho: $(".ModalCarrinho .Informacoes h3"), BtnEnviarSacola: $("#BtnEnviarSacola"),
    ProdutosSacola: $("#ProdutosSacola"), SacolaQuantidade: $("#SacolaQuantidade"),
    ItensNotaFiscal: $("#ItensNotaFiscal"), TotalNotaTopo: $("#TotalNotaTopo"),
    TotalNotaFinal: $("#TotalNotaFinal"), BtnFinalizarPedido: $("#BtnFinalizarPedido")
}

const Carrinho = CriarCarrinho()
let ListaProdutos = []
let FiltroAtual = "Tudo"
const Renderizador = CriarRenderizadorCarrinho({ elementos: Elementos, carrinho: Carrinho, produtos: () => ListaProdutos })

function RenderizarProdutos() {
    const Encontrados = FiltrarProdutos(ListaProdutos, FiltroAtual, Elementos.CampoBusca?.value || "")
    Elementos.InsertProduct.innerHTML = Encontrados.length
        ? Encontrados.map(({ Produto: Item, Index }) => Produtos({ Imagem: Item.Modelo || "Assets/Images/Sem roupa.png", Titulo: Item.Titulo || "Sem título", Preco: Item.Preco ?? "00,00", Id: Item.Id ?? "—", Index })).join("")
        : '<p class="ProdutosVazios">Nenhum produto encontrado.</p>'
}

function AdicionarAoCarrinho(Index) {
    const Resultado = Carrinho.adicionar(Index, ListaProdutos[Index])
    if (!Resultado.ok) {
        if (Resultado.motivo === "estoque") {
            const Item = ListaProdutos[Index]
            alert(`Estoque máximo atingido!\n\nProduto: ${Item?.Titulo || "Produto"}\nDisponível: ${Resultado.estoque} unidades.`)
        }
        return
    }
    Renderizador.RenderizarCarrinho()
}

function ProcessarAcaoCarrinho(Evento) {
    const Botao = Evento.target.closest("[data-action]")
    if (!Botao) return
    const Index = Number(Botao.dataset.productIndex)
    if (!Number.isInteger(Index) || Index < 0) return
    switch (Botao.dataset.action) {
        case "remove": Carrinho.remover(Index); break
        case "decrease": Carrinho.diminuir(Index); break
        case "increase": AdicionarAoCarrinho(Index); return
        default: return
    }
    Renderizador.RenderizarCarrinho()
}

function InicializarEventos() {
    Elementos.InsertProduct.addEventListener("click", (Evento) => {
        const Botao = Evento.target.closest("[data-action]")
        if (!Botao) return
        const Index = Number(Botao.dataset.productIndex)
        if (Botao.dataset.action === "add") AdicionarAoCarrinho(Index)
        if (Botao.dataset.action === "compra" && ListaProdutos[Index]) AbrirWhatsApp(MensagemProduto(ListaProdutos[Index]))
    })

    Elementos.InserirProduto.addEventListener("click", ProcessarAcaoCarrinho)
    Elementos.ProdutosSacola.addEventListener("click", ProcessarAcaoCarrinho)
    Elementos.ProdutosSacola.addEventListener("change", (Evento) => {
        const Seletor = Evento.target.closest('select[data-action^="variant-"]')
        if (!Seletor) return
        const Campo = Seletor.dataset.action === "variant-size" ? "Tamanho" : "Cor"
        Carrinho.atualizarVariacao(Number(Seletor.dataset.productIndex), Campo, Seletor.value)
        Renderizador.RenderizarSacola()
    })

    Elementos.BotoesFiltro.forEach((Botao) => Botao.addEventListener("click", () => {
        Elementos.BotoesFiltro.forEach((Item) => Item.classList.toggle("BtnFilterSearchActive", Item === Botao))
        FiltroAtual = Botao.textContent.trim()
        RenderizarProdutos()
    }))
    Elementos.CampoBusca?.addEventListener("input", RenderizarProdutos)
    Elementos.BtnToggleSacola?.addEventListener("click", AlternarCarrinho)
    Elementos.BtnEnviarSacola?.addEventListener("click", EnviarPedidoWhatsApp)
    Elementos.BtnFinalizarPedido?.addEventListener("click", EnviarPedidoWhatsApp)
}

function AlternarCarrinho() {
    const Abrir = !Elementos.ModalCarrinho.classList.contains("slide-left")
    Elementos.ModalCarrinho.classList.toggle("slide-left", Abrir)
    Elementos.ModalCarrinho.classList.toggle("slider-right", !Abrir)
}

function EnviarPedidoWhatsApp() {
    const Mensagem = MensagemCarrinho(Carrinho.Itens, Carrinho.Variacoes, ListaProdutos)
    if (!Mensagem) {
        alert("Sua sacola está vazia!")
        return
    }
    AbrirWhatsApp(Mensagem)
}

async function InicializarAplicacao() {
    InicializarNavegacao()
    InicializarAjuda()
    InicializarEventos()
    const Resposta = await Produto()
    if (!Resposta.Status) {
        Elementos.InsertProduct.innerHTML = `<p class="ProdutosVazios">${Resposta.Mensagem}</p>`
        return
    }
    ListaProdutos = Resposta.Data
    RenderizarProdutos()
    Renderizador.RenderizarCarrinho()
}

InicializarAplicacao().catch((Erro) => {
    console.error("Falha ao iniciar a aplicação:", Erro)
    Elementos.InsertProduct.innerHTML = '<p class="ProdutosVazios">Não foi possível carregar a loja. Tente novamente.</p>'
})
