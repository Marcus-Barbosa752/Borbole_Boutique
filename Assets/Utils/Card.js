export function Produtos({ Imagem, Titulo, Preco, Id, Index }) {
    return `
    <article class="CardProdutos" data-product-index="${Index}">
        <div class="BackgroundImg">
            <img src="${Imagem}" alt="${Titulo}">
        </div>

        <div class="Informacoes">
            <div class="Top">${Titulo}<small class="ProdutoId">ID: ${Id}</small></div>

            <div class="Bottom">
                <span>R$ ${Preco}</span>

                <nav aria-label="Ações do produto">
                    <img class="AdicionarCarrinho" data-action="add" data-product-index="${Index}" width="20" src="Assets/Images/Icon/shopping-bag-add.svg" alt="Adicionar ${Titulo} na sacola" title="Adicionar na sacola" role="button" tabindex="0">
                    <img data-action="compra" width="20" src="Assets/Images/Icon/user-bag.svg" data-product-index="${Index}" title="Pedir" alt="">
                </nav>
            </div>
        </div>
    </article>
    `
}
