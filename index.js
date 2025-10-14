const {
  fortalecer,
  fortalecimentoAtaque,
  fortalecimentoDefesa,
  fortalecimentoTotal,
  atacar,
  curar
} = require('./batalha');

const dragao = {
  nome: "Dragão",
  ataque: 50,
  defesa: 30,
  vida: 100
};

const guerreiro = {
  nome: "Guerreiro",
  ataque: 40,
  defesa: 20,
  vida: 100
};

atacar(dragao, guerreiro);
atacar(guerreiro, dragao);

fortalecer(guerreiro, fortalecimentoAtaque);
fortalecer(dragao, fortalecimentoTotal);
fortalecer(guerreiro, fortalecimentoDefesa);

console.log("\nEstado final dos monstros:");
console.log("Dragão:", dragao);
console.log("Guerreiro:", guerreiro);
