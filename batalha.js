function criarMonstro({ nome, vida, ataque, defesa }) {
  return {
    nome,
    vida,
    ataque,
    defesa,
    maxVida: vida
  };
}

function atacar(M1, M2) {
  if (M1.ataque > M2.defesa) {
    const dano = M1.ataque - M2.defesa;
    M2.vida = Math.max(0, M2.vida - dano);
    console.log(`${M1.nome} atacou ${M2.nome} e causou ${dano} de dano!`);
    return true;
  } else {
    const contra = M2.defesa - M1.ataque;
    M1.vida = Math.max(0, M1.vida - contra);
    console.log(`${M2.nome} defendeu bem! ${M1.nome} perdeu ${contra} de vida!`);
    return false;
  }
}

function curar(monstro, valor) {
  monstro.vida = Math.min(monstro.maxVida, monstro.vida + valor);
  console.log(`${monstro.nome} recuperou ${valor} de vida!`);
  return monstro;
}

function fortalecer(monstro, callback) {
  if (typeof callback === 'function') {
    return callback(monstro);
  } else {
    throw new Error('O callback precisa ser uma função!');
  }
}

function fortalecimentoAtaque(monstro) {
  monstro.ataque = Math.round(monstro.ataque * 1.3);
  console.log(`${monstro.nome} teve o ataque fortalecido em 30%!`);
  return monstro;
}

function fortalecimentoTotal(monstro) {
  monstro.ataque = Math.round(monstro.ataque * 1.5);
  monstro.defesa = Math.round(monstro.defesa * 1.5);
  console.log(`${monstro.nome} teve ataque e defesa fortalecidos em 50%!`);
  return monstro;
}

function fortalecimentoDefesa(monstro) {
  monstro.defesa = Math.round(monstro.defesa * 1.25);
  console.log(`${monstro.nome} teve a defesa fortalecida em 25%!`);
  return monstro;
}

module.exports = {
  criarMonstro,
  atacar,
  curar,
  fortalecer,
  fortalecimentoAtaque,
  fortalecimentoTotal,
  fortalecimentoDefesa
};
