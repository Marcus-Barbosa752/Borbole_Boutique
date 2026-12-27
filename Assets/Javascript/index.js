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
    Main: $("main"),
    InsertProduct: $("#InsertProduct"), InserirProduto: $(".InserirProduto"), CampoBusca: $(".campo-busca input"),
    BotoesFiltro: [...document.querySelectorAll(".FilterSearch nav button")], ModalCarrinho: $(".ModalCarrinho"),
    BtnToggleSacola: $("#BtnToggleSacola"), ContadorModal: $(".ModalCarrinho > h4 span"),
    TotalCarrinho: $(".ModalCarrinho .Informacoes h3"), BtnEnviarSacola: $("#BtnEnviarSacola"),
    ProdutosSacola: $("#ProdutosSacola"), SacolaQuantidade: $("#SacolaQuantidade"),
    SobreProduto: $(".SobreProduto"), BtnVoltarProduto: $(".HeaderSobreProduto button"),
    FotoDetalhe: $(".BgProduto img"), NomeDetalhe: $(".SobreProduto .Top h4"),
    PrecoDetalhe: $(".SobreProduto .Top div span:nth-child(1)"),
    IdDetalhe: $(".SobreProduto .Top div span:nth-child(2)"),
    EstoqueDetalhe: $(".SobreProduto .Top div span:nth-child(3)"),
    CoresDetalhe: $(".SobreProduto .InserirCores"), TamanhosDetalhe: $(".SobreProduto .Tamanho"),
    BtnPedidoDetalhe: $(".SobreProduto .Bottom button:nth-child(1)"),
    BtnAdicionarDetalhe: $(".SobreProduto .Bottom button:nth-child(2)"),
    ItensNotaFiscal: $("#ItensNotaFiscal"), TotalNotaTopo: $("#TotalNotaTopo"),
    TotalNotaFinal: $("#TotalNotaFinal"), BtnFinalizarPedido: $("#BtnFinalizarPedido")
}

const Carrinho = CriarCarrinho()
let ListaProdutos = []
let FiltroAtual = "Tudo"
let ProdutoSelecionado = null
let PosicaoScrollInicio = 0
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

function Escapar(Valor) {
    return String(Valor ?? "").replace(/[&<>"']/g, (Caractere) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[Caractere])
}

function ObterCodigoCor(NomeCor) {
    const Nome = String(NomeCor ?? "").trim()
    const Cores = {
        vermelho: "#e53935",
        vermelha: "#e53935",
        preto: "#111111",
        preta: "#111111",
        branco: "#ffffff",
        branca: "#ffffff",
        azul: "#2878d0",
        azulmarinho: "#172554",
        "azul-marinho": "#172554",
        azulclaro: "#8ec5ff",
        "azul-claro": "#8ec5ff",
        verde: "#25834a",
        amarelo: "#facc15",
        amarela: "#facc15",
        rosa: "#ec8db5",
        roxo: "#8053a6",
        lilas: "#b69ad8",
        lilás: "#b69ad8",
        laranja: "#f28c28",
        marrom: "#795548",
        cinza: "#888888",
        cinzaescuro: "#444444",
        "cinza-escuro": "#444444",
        bege: "#e8d2b7",
        dourado: "#d4af37",
        dourada: "#d4af37",
        prata: "#c0c0c0"
    }
    const Chave = Nome.toLocaleLowerCase("pt-BR").replace(/\s+/g, "")
    if (Cores[Chave]) return Cores[Chave]
    if (typeof CSS !== "undefined" && CSS.supports("color", Nome)) return Nome
    return "#bdbdbd"
}

function AbrirDetalhesProduto(Index) {
    const Item = ListaProdutos[Index]
    if (!Item || !Elementos.SobreProduto) return
    ProdutoSelecionado = { Item, Index }
    Elementos.FotoDetalhe.src = Item.Modelo || "Assets/Images/Sem roupa.png"
    Elementos.FotoDetalhe.alt = Item.Titulo || "Imagem do produto"
    Elementos.NomeDetalhe.textContent = Item.Titulo || "Sem título"
    Elementos.PrecoDetalhe.textContent = `R$ ${Item.Preco ?? "0,00"}`
    Elementos.IdDetalhe.textContent = `ID: ${Item.Id ?? "—"}`
    Elementos.EstoqueDetalhe.textContent = `Estoque: ${Math.max(0, Number(Item.Quantidade) || 0)}`

    const Cores = Array.isArray(Item.Cores) ? Item.Cores : []
    Elementos.CoresDetalhe.innerHTML = Cores.length
        ? Cores.map((Cor, i) => `<button type="button" class="CardCorRoupa${i === 0 ? " selecionado" : ""}" data-variant="cor" data-value="${Escapar(Cor)}" style="--cor-produto: ${Escapar(ObterCodigoCor(Cor))}" aria-label="Selecionar cor ${Escapar(Cor)}" aria-pressed="${i === 0}"><span>${Escapar(Cor)}</span></button>`).join("")
        : '<span class="VariacaoIndisponivel">Sem opções de cor</span>'
    const Tamanhos = Array.isArray(Item.Tamanhos) ? Item.Tamanhos : []
    Elementos.TamanhosDetalhe.innerHTML = Tamanhos.length
        ? Tamanhos.map((Tamanho, i) => `<button type="button" class="${i === 0 ? "BtnEscolhaCorRoupa selecionado" : ""}" data-variant="tamanho" data-value="${Escapar(Tamanho)}" aria-pressed="${i === 0}">${Escapar(Tamanho)}</button>`).join("")
        : '<span class="VariacaoIndisponivel">Tamanho único / não se aplica</span>'
    // Guarda a posição original antes de levar a tela inicial suavemente ao topo.
    PosicaoScrollInicio = Elementos.Main?.scrollTop || 0
    Elementos.Main?.scrollTo({ top: 0, behavior: "smooth" })
    Elementos.Main?.classList.add("produto-detalhe-aberto")

    Elementos.SobreProduto.classList.add("produto-aberto")
    Elementos.SobreProduto.setAttribute("aria-hidden", "false")
    Elementos.SobreProduto.scrollTop = 0
}

function FecharDetalhesProduto() {
    Elementos.SobreProduto?.classList.remove("produto-aberto")
    Elementos.SobreProduto?.setAttribute("aria-hidden", "true")
    ProdutoSelecionado = null

    // Libera o scroll da tela inicial e restaura a posição anterior.
    Elementos.Main?.classList.remove("produto-detalhe-aberto")
    Elementos.Main?.scrollTo({ top: PosicaoScrollInicio, behavior: "smooth" })
}

function ObterVariacoesDetalhe() {
    return {
        Cor: Elementos.CoresDetalhe.querySelector('[data-variant="cor"].selecionado')?.dataset.value || "",
        Tamanho: Elementos.TamanhosDetalhe.querySelector('[data-variant="tamanho"].selecionado')?.dataset.value || ""
    }
}

function AdicionarProdutoDetalhe() {
    if (!ProdutoSelecionado) return
    const { Item, Index } = ProdutoSelecionado
    const Resultado = Carrinho.adicionar(Index, Item)
    if (!Resultado.ok) {
        if (Resultado.motivo === "estoque") alert(`Estoque máximo atingido!\n\nProduto: ${Item.Titulo || "Produto"}\nDisponível: ${Resultado.estoque} unidades.`)
        return
    }
    const Variacoes = ObterVariacoesDetalhe()
    Carrinho.atualizarVariacao(Index, "Cor", Variacoes.Cor)
    Carrinho.atualizarVariacao(Index, "Tamanho", Variacoes.Tamanho)
    Renderizador.RenderizarCarrinho()
    FecharDetalhesProduto()
}

function InicializarEventos() {
    Elementos.InsertProduct.addEventListener("keydown", (Evento) => {
        if (Evento.key !== "Enter" && Evento.key !== " ") return
        const Card = Evento.target.closest(".CardProdutos[data-product-index]")
        if (!Card || Evento.target.closest("button")) return
        Evento.preventDefault()
        AbrirDetalhesProduto(Number(Card.dataset.productIndex))
    })

    Elementos.InsertProduct.addEventListener("click", (Evento) => {
        const Botao = Evento.target.closest("[data-action]")
        if (Botao) {
            const Index = Number(Botao.dataset.productIndex)
            if (Botao.dataset.action === "add") AdicionarAoCarrinho(Index)
            if (Botao.dataset.action === "compra" && ListaProdutos[Index]) AbrirWhatsApp(MensagemProduto(ListaProdutos[Index]))
            return
        }
        const Card = Evento.target.closest(".CardProdutos[data-product-index]")
        if (Card) AbrirDetalhesProduto(Number(Card.dataset.productIndex))
    })

    Elementos.BtnVoltarProduto?.addEventListener("click", FecharDetalhesProduto)
    Elementos.SobreProduto?.addEventListener("click", (Evento) => {
        const Variacao = Evento.target.closest("[data-variant]")
        if (!Variacao) return
        const Grupo = Variacao.closest(".InserirCores, .Tamanho")
        Grupo?.querySelectorAll("[data-variant]").forEach((Botao) => {
            const Ativo = Botao === Variacao
            Botao.classList.toggle("selecionado", Ativo)
            Botao.classList.toggle("BtnEscolhaCorRoupa", Ativo && Botao.dataset.variant === "tamanho")
            Botao.setAttribute("aria-pressed", String(Ativo))
        })
    })
    Elementos.BtnAdicionarDetalhe?.addEventListener("click", AdicionarProdutoDetalhe)
    Elementos.BtnPedidoDetalhe?.addEventListener("click", () => {
        if (!ProdutoSelecionado) return
        const Variacoes = ObterVariacoesDetalhe()
        const Complemento = [Variacoes.Cor ? `Cor: ${Variacoes.Cor}` : "", Variacoes.Tamanho ? `Tamanho: ${Variacoes.Tamanho}` : ""].filter(Boolean)
        AbrirWhatsApp(MensagemProduto(ProdutoSelecionado.Item).replace("Aguardo o retorno.", [...Complemento, "", "Aguardo o retorno."].join("\n")))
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
