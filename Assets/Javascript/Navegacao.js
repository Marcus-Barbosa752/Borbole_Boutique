const BtnNav = document.querySelectorAll(".BtnNav")
const Main = document.querySelector("main")

BtnNav.forEach((Botao) => {
    Botao.addEventListener("click", () => {
        const Pagina = Botao.dataset.page

        if (!["inicio", "sacola", "ajuda", "sobre"].includes(Pagina)) return

        BtnNav.forEach((Item) => Item.classList.remove("ActivateButtonNav"))
        Botao.classList.add("ActivateButtonNav")

        Main.classList.toggle("sacola-ativa", Pagina === "sacola")
        Main.classList.toggle("ajuda-ativa", Pagina === "ajuda")
        Main.classList.toggle("sobre-ativa", Pagina === "sobre")

        // Ao sair da sacola, garante que a página inicial volte ao estado normal.
        if (Pagina === "inicio") {
            Main.classList.remove("sacola-ativa", "ajuda-ativa")
        }
    })
})
