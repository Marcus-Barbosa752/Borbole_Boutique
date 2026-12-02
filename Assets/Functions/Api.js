
export async function Produto() {
    try {
        const Url = await fetch("./Assets/Database/Produtos.json")

        if (!Url.ok) {
            return {
                Status: false,
                Mensagem: "Banco de dados dos produtos não foi encontrado!",
                Data: []
            }
        }

        const Resposta = await Url.json()

        if (!Array.isArray(Resposta) || Resposta.length === 0) {
            return {
                Status: false,
                Mensagem: "Banco de dados dos produtos está vazio ou possui formato inválido!",
                Data: []
            }
        }

        return {
            Status: true,
            Mensagem: "Ok",
            Data: Resposta
        }

    } catch (e) {
        console.error("Erro ao carregar produtos:", e)

        return {
            Status: false,
            Mensagem: "Ocorreu um erro ao estabelecer uma conexão com o banco de dados dos produtos!",
            Data: []
        }
    }
}
