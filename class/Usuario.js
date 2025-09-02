class Usuario {
    #ativo
    static totalUsuarios = 0

    constructor(nome, idade, email) {
        this.nome = nome
        this.idade = idade
        this.email = email
        Usuario.totalUsuarios += 1
    }


    get ativo() {
        return this.#ativo
    }

    set ativo(value) {
        this.#ativo = value

    }

    get boasVindas() {
        return `Bem-vindo, ${this.nome}!`
    }

    static contarUsuarios() {
        return `Total de usuários criados: ${this.totalUsuarios}`
    }


    mostrarDados() {
        console.log(`
            ${this.boasVindas}
            nome: ${this.nome}
            idade:${this.idade}
            email:${this.email}
            ativo :${this.ativo}
            ===========================
            `)

    }

}

module.exports = Usuario 
