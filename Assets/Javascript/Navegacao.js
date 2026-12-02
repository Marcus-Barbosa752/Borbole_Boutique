const BtnNav = document.querySelectorAll(".BtnNav")

BtnNav.forEach((Btn) => {
    Btn.addEventListener("click", () => {
        BtnNav.forEach((Item) => Item.classList.remove("ActivateButtonNav"))
        Btn.classList.add("ActivateButtonNav")
    })
})
