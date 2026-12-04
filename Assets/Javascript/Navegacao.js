const BtnNav = document.querySelectorAll(".BtnNav")
const Main = document.querySelector("main")

BtnNav.forEach((Botao) => {
    Botao.addEventListener("click", () => {
        const Pagina = Botao.dataset.page

        if (Pagina !== "inicio" && Pagina !== "sacola") return

        BtnNav.forEach((Item) => Item.classList.remove("ActivateButtonNav"))
        Botao.classList.add("ActivateButtonNav")

        Main.classList.toggle("sacola-ativa", Pagina === "sacola")
    })
})
