import { EscaparHTML } from "./Texto.js"

export function Produtos({ Imagem, Titulo, Preco, Id, Index }) {
    const Nome = EscaparHTML(Titulo)
    return `
    <article class="CardProdutos" data-product-index="${Index}">
        <div class="BackgroundImg"><img src="${EscaparHTML(Imagem)}" alt="${Nome}" loading="lazy"></div>
        <div class="Informacoes">
            <div class="Top">${Nome}<small class="ProdutoId">ID: ${EscaparHTML(Id)}</small></div>
            <div class="Bottom">
                <span>R$ ${EscaparHTML(Preco)}</span>
                <nav aria-label="Ações do produto">
                    <button type="button" class="AdicionarCarrinho" data-action="add" data-product-index="${Index}" aria-label="Adicionar ${Nome} na sacola" title="Adicionar na sacola"><img width="20" src="Assets/Images/Icon/shopping-bag-add.svg" alt=""></button>
                    <button type="button" data-action="compra" data-product-index="${Index}" title="Pedir" aria-label="Comprar ${Nome}"><img width="20" src="Assets/Images/Icon/user-bag.svg" alt=""></button>
                </nav>
            </div>
        </div>
    </article>`
}
