import { AbrirWhatsApp } from "../Functions/WhatsApp.js"
import { Normalizar } from "../Utils/Texto.js"

export function InicializarAjuda() {
    const Input = document.getElementById("InputSearchAjuda")
    const Lista = document.querySelector(".CardsPeguntas")
    const BotaoWhatsApp = document.querySelector(".AbaAjuda .Bottom .Info button")
    if (!Lista) return

    const Respostas = {
        "Posso devolver uma peça após remover a etiqueta?": "As condições de troca ou devolução precisam ser confirmadas diretamente com o atendimento. Chame pelo WhatsApp para verificar seu caso antes de enviar a peça.",
        "Quais são as formas de pagamento?": "As formas de pagamento disponíveis não estão especificadas nesta página. Entre em contato pelo WhatsApp para consultar as opções aceitas no momento."
    }

    Lista.querySelectorAll(".CardPerguntasFrequentes").forEach((Card, Index) => {
        const Botao = Card.querySelector("button")
        if (!Botao || Card.querySelector(".RespostaPergunta")) return
        const Pergunta = Botao.childNodes[0]?.textContent?.trim() || Botao.textContent.trim()
        const Painel = document.createElement("p")
        Painel.className = "RespostaPergunta"
        Painel.textContent = Respostas[Pergunta] || "Para confirmar essa informação, entre em contato com nosso atendimento pelo WhatsApp."
        Painel.hidden = true
        Painel.id = `RespostaAjuda${Index + 1}`
        Botao.type = "button"
        Botao.setAttribute("aria-expanded", "false")
        Botao.setAttribute("aria-controls", Painel.id)
        Card.append(Painel)
        Botao.addEventListener("click", () => {
            const Abrir = Painel.hidden
            Lista.querySelectorAll(".CardPerguntasFrequentes").forEach((Outro) => {
                const OutroPainel = Outro.querySelector(".RespostaPergunta")
                const OutroBotao = Outro.querySelector("button")
                if (OutroPainel) OutroPainel.hidden = true
                if (OutroBotao) {
                    OutroBotao.setAttribute("aria-expanded", "false")
                    OutroBotao.classList.remove("PerguntaAtiva")
                }
            })
            if (Abrir) {
                Painel.hidden = false
                Botao.setAttribute("aria-expanded", "true")
                Botao.classList.add("PerguntaAtiva")
            }
        })
    })

    if (Input) Input.addEventListener("input", () => {
        let Encontradas = 0
        Lista.querySelectorAll(".CardPerguntasFrequentes").forEach((Card) => {
            const Visivel = Normalizar(Card.textContent).includes(Normalizar(Input.value))
            Card.hidden = !Visivel
            if (Visivel) Encontradas++
            else {
                const Painel = Card.querySelector(".RespostaPergunta")
                const Botao = Card.querySelector("button")
                if (Painel) Painel.hidden = true
                if (Botao) Botao.setAttribute("aria-expanded", "false")
            }
        })
        let Aviso = Lista.querySelector(".AjudaSemResultado")
        if (!Aviso) {
            Aviso = document.createElement("p")
            Aviso.className = "AjudaSemResultado"
            Aviso.textContent = "Nenhuma pergunta encontrada."
            Lista.append(Aviso)
        }
        Aviso.hidden = Encontradas > 0
    })

    BotaoWhatsApp?.addEventListener("click", () => AbrirWhatsApp("Olá! Preciso de ajuda com a Borbole Boutique."))
}
