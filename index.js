// ===================================
// Desafio: Escrevendo as Classes de um Jogo
// ===================================

class Heroi {
  // Propriedades do herói
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  // Método atacar
  atacar() {
    let ataque = "";

    // Estrutura de decisão para definir o tipo de ataque
    if (this.tipo === "mago") {
      ataque = "magia";
    } else if (this.tipo === "guerreiro") {
      ataque = "espada";
    } else if (this.tipo === "monge") {
      ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
      ataque = "shuriken";
    } else {
      ataque = "ataque desconhecido";
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

// ===================================
// Criando objetos (instâncias da classe)
// ===================================

const heroi1 = new Heroi("Merlin", 120, "mago");
const heroi2 = new Heroi("Arthur", 35, "guerreiro");
const heroi3 = new Heroi("Lee", 28, "monge");
const heroi4 = new Heroi("Kage", 22, "ninja");

// Chamando o método atacar de cada herói
heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();

// ===================================
// Criando e atacando vários heróis de uma vez
// ===================================

console.log("\n--- Batalha em grupo ---");

const grupo = [
  new Heroi("Zara",  19, "maga"),       // tipo não mapeado → "ataque desconhecido"
  new Heroi("Ryu",   30, "monge"),
  new Heroi("Yuki",  25, "ninja"),
  new Heroi("Brom",  40, "guerreiro"),
  new Heroi("Elara", 99, "mago"),
];

for (let i = 0; i < grupo.length; i++) {
  grupo[i].atacar();
}