import { Normalizar } from "../Utils/Texto.js"

export function FiltrarProdutos(Lista, Filtro = "Tudo", Busca = "") {
    const Termo = Normalizar(Busca)
    return Lista.map((Produto, Index) => ({ Produto, Index })).filter(({ Produto }) => {
        const Tipo = Normalizar(Produto.Filtro || Produto.Tipo)
        const Categoria = Normalizar(Filtro)
        let CategoriaValida = !Categoria || Categoria === "tudo"
        if (!CategoriaValida && Categoria === "bijuteria") CategoriaValida = Tipo.includes("bijuteria") || Tipo.includes("joia")
        else if (!CategoriaValida && (Categoria === "vestido" || Categoria === "camisa")) {
            CategoriaValida = Tipo === Categoria || Tipo === "roupa" || Tipo.includes(Categoria)
        } else if (!CategoriaValida) CategoriaValida = Tipo.includes(Categoria)

        const BuscaValida = !Termo || Normalizar(Produto.Titulo).includes(Termo) || Normalizar(Produto.Id).includes(Termo)
        return CategoriaValida && BuscaValida
    })
}
