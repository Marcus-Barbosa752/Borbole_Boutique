export function Card({ Modelo, Titulo, Preco, Quantidade, Index }) {
    return `
    <article class="CardCarrinho" data-cart-index="${Index}">
        <div class="BgPeca">
            <img src="${Modelo}" alt="${Titulo}">
        </div>

        <div class="Informacoes">
            <h4>
                ${Titulo}
                <button type="button" class="icone-del-product-bag" data-action="remove" data-product-index="${Index}" aria-label="Remover ${Titulo} do carrinho">
                    <img width="20" src="Assets/Images/Icon/trash-xmark.svg" alt="">
                </button>
            </h4>

            <section>
                <span>R$ ${Preco}</span>

                <div class="Count">
                    <button type="button" data-action="decrease" data-product-index="${Index}" aria-label="Diminuir quantidade">-</button>
                    <span>${Quantidade}</span>
                    <button type="button" data-action="increase" data-product-index="${Index}" aria-label="Aumentar quantidade">+</button>
                </div>
            </section>
        </div>
    </article>
    `
}
