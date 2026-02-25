class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        const ataque = {
            mago: "magia",
            guerreiro: "espada",
            monge: "artes marciais",
            ninja: "shuriken"
        }

        console.log(`${this.nome} atacou usando ${ataque[this.tipo]}`);
    }
}

const invocarAtaque = (nome, idade, tipo) => {
    new Heroi(nome, idade, tipo).atacar();
};

const listarHerois = [
    { nome: "Kraiser", idade: 2000, tipo: "mago" },
    { nome: "Palantir", idade: 120, tipo: "guerreiro" },
    { nome: "Murim", idade: 270, tipo: "monge" },
    { nome: "Khrugger", idade: 25, tipo: "ninja" }
]

listarHerois.forEach(heroi => {
    invocarAtaque(heroi.nome, heroi.idade, heroi.tipo)
});





