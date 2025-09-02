const prompt = require("prompt-sync")()
const Usuario = require("./class/Usuario")

let usuarios = []

while (true) {
    let nome = prompt("Digite seu nome: ")
    let idade = parseInt(prompt("Digite sua idade: "))
    let email = prompt("Digite seu email: ")

    let ativo = prompt("Usuário ativo? [S/N]: ").toLowerCase()
    if (ativo !== "s" && ativo !== "n") {
        console.log("Dado incorreto!")
        process.exit()
    }

    let user = new Usuario(nome, idade, email)
    user.ativo = ativo === "s"

    usuarios.push(user)

    let continuar = prompt("Deseja adicionar outro usuário? [S/N]: ").toLowerCase()
    if (continuar !== "s" && continuar !== "n") {
        console.log("Dado incorreto!")
        process.exit()
    }

    if (continuar === "n") {
        break
    }
}


for (let i = 0; i < usuarios.length; i++) {
    usuarios[i].mostrarDados()
}


console.log(Usuario.contarUsuarios())
