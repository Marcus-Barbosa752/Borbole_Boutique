import { EscaparHTML } from "../Utils/Texto.js"

export function Card({ Modelo, Titulo, Preco, Quantidade, Index }) {
    const Nome = EscaparHTML(Titulo)
    return `
    <article class="CardCarrinho" data-cart-index="${Index}">
        <div class="BgPeca"><img src="${EscaparHTML(Modelo)}" alt="${Nome}" loading="lazy"></div>
        <div class="Informacoes">
            <h4>${Nome}<button type="button" class="icone-del-product-bag" data-action="remove" data-product-index="${Index}" aria-label="Remover ${Nome} do carrinho"><img width="20" src="Assets/Images/Icon/trash-xmark.svg" alt=""></button></h4>
            <section><span>R$ ${EscaparHTML(Preco)}</span><div class="Count"><button type="button" data-action="decrease" data-product-index="${Index}" aria-label="Diminuir quantidade">−</button><span>${Quantidade}</span><button type="button" data-action="increase" data-product-index="${Index}" aria-label="Aumentar quantidade">+</button></div></section>
        </div>
    </article>`
}
