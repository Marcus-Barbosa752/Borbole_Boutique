export function InicializarNavegacao() {
    const Botoes = document.querySelectorAll(".BtnNav")
    const Main = document.querySelector("main")
    const BtnToggleMain = document.querySelector(".BtnToggleMain")

    BtnToggleMain.onclick = () => {
        document.querySelector(".SpanToogleMainUm").classList.toggle("ActiveSpanToggleMainUm")
        document.querySelector(".SpanToogleMainDois").classList.toggle("ActiveSpanToggleMainDois")

        document.getElementById("Main").classList.toggle("OpenMenuMain")
    }

    if (!Main || !Botoes.length) return

    const ClassesPagina = { inicio: [], sacola: ["sacola-ativa"], ajuda: ["ajuda-ativa"], sobre: ["sobre-ativa"] }
    Botoes.forEach((Botao) => Botao.addEventListener("click", () => {
        const Pagina = Botao.dataset.page
        if (!Object.hasOwn(ClassesPagina, Pagina)) return
        Botoes.forEach((Item) => Item.classList.toggle("ActivateButtonNav", Item === Botao))
        Main.classList.remove("sacola-ativa", "ajuda-ativa", "sobre-ativa")
        Main.classList.add(...ClassesPagina[Pagina])
    }))
}
