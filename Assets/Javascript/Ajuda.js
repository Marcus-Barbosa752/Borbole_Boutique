const InputSearchAjuda = document.getElementById("InputSearchAjuda")
const CardsPerguntas = document.querySelector(".CardsPeguntas")
const BtnWhatsAppAjuda = document.querySelector(".AbaAjuda .Bottom .Info button")

const TelefoneAtendimento = "555571993359371"

const RespostasAjuda = {
    "Posso devolver uma peça após remover a etiqueta?":
        "As condições de troca ou devolução precisam ser confirmadas diretamente com o atendimento. Chame pelo WhatsApp para verificar seu caso antes de enviar a peça.",
    "Quais são as formas de pagamento?":
        "As formas de pagamento disponíveis não estão especificadas nesta página. Entre em contato pelo WhatsApp para consultar as opções aceitas no momento."
}

// Adiciona respostas e comportamento de acordeão aos cards existentes.
CardsPerguntas.querySelectorAll(".CardPerguntasFrequentes").forEach((Card, Index) => {
    const Botao = Card.querySelector("button")
    if (!Botao) return

    const Pergunta = Botao.childNodes[0].textContent.trim()
    const Resposta = RespostasAjuda[Pergunta] || "Para confirmar essa informação, entre em contato com nosso atendimento pelo WhatsApp."

    const Painel = document.createElement("p")
    Painel.className = "RespostaPergunta"
    Painel.textContent = Resposta
    Painel.hidden = true
    Painel.id = `RespostaAjuda${Index + 1}`

    Botao.type = "button"
    Botao.setAttribute("aria-expanded", "false")
    Botao.setAttribute("aria-controls", Painel.id)
    Botao.append(document.createElement("span"))
    const Seta = Botao.querySelector("img")
    if (Seta) Seta.alt = "Mostrar resposta"

    Card.append(Painel)

    Botao.addEventListener("click", () => {
        const VaiAbrir = Painel.hidden

        // Mantém uma pergunta aberta por vez.
        CardsPerguntas.querySelectorAll(".CardPerguntasFrequentes").forEach((OutroCard) => {
            const OutroBotao = OutroCard.querySelector("button")
            const OutraResposta = OutroCard.querySelector(".RespostaPergunta")
            if (!OutraBotao || !OutraResposta) return
            OutraResposta.hidden = true
            OutroBotao.setAttribute("aria-expanded", "false")
            OutroBotao.classList.remove("PerguntaAtiva")
        })

        if (VaiAbrir) {
            Painel.hidden = false
            Botao.setAttribute("aria-expanded", "true")
            Botao.classList.add("PerguntaAtiva")
        }
    })
})

// Pesquisa por palavras presentes na pergunta ou na resposta.
InputSearchAjuda.addEventListener("input", () => {
    const Termo = InputSearchAjuda.value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()

    let Encontradas = 0

    CardsPerguntas.querySelectorAll(".CardPerguntasFrequentes").forEach((Card) => {
        const Texto = Card.textContent
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()

        const Corresponde = Texto.includes(Termo)
        Card.hidden = !Corresponde

        if (!Corresponde) {
            const Resposta = Card.querySelector(".RespostaPergunta")
            const Botao = Card.querySelector("button")
            if (Resposta) Resposta.hidden = true
            if (Botao) Botao.setAttribute("aria-expanded", "false")
        } else {
            Encontradas++
        }
    })

    let Aviso = CardsPerguntas.querySelector(".AjudaSemResultado")
    if (!Aviso) {
        Aviso = document.createElement("p")
        Aviso.className = "AjudaSemResultado"
        Aviso.textContent = "Nenhuma pergunta encontrada."
        CardsPerguntas.append(Aviso)
    }
    Aviso.hidden = Encontradas > 0
})

BtnWhatsAppAjuda.addEventListener("click", () => {
    const Mensagem = "Olá! Preciso de ajuda com a Borbole Boutique."
    const Link = `https://wa.me/${TelefoneAtendimento}?text=${encodeURIComponent(Mensagem)}`
    window.open(Link, "_blank")
})
