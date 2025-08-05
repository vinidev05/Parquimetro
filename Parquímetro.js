// Classe com os cálculos
class Parquimetro {
  constructor(valor) {
    this.valor = valor;
  }

  calcularTempo() {
    if (this.valor >= 3.00) {
      return 120;
    } else if (this.valor >= 1.75) {
      return 60;
    } else if (this.valor >= 1.00) {
      return 30;
    } else {
      return 0; // valor insuficiente
    }
  }

  calcularTroco() {
    if (this.valor > 3.00) {
      return this.valor - 3.00;
    } else {
      return 0;
    }
  }
}

// Função que roda quando clica no botão
function calcularParquimetro() {
  const valor = parseFloat(document.getElementById("valor").value);
  const mensagem = document.getElementById("mensagem");

  if (isNaN(valor)) {
    mensagem.textContent = "Por favor, digite um valor válido.";
    return;
  }

  const parquimetro = new Parquimetro(valor);
  const tempo = parquimetro.calcularTempo();
  const troco = parquimetro.calcularTroco();

  if (tempo === 0) {
    mensagem.textContent = "Valor insuficiente. Deposite pelo menos R$ 1,00.";
  } else {
    let texto = `Tempo liberado: ${tempo} minutos.`;
    if (troco > 0) {
      texto += ` Troco: R$ ${troco.toFixed(2)}`;
    }
    mensagem.textContent = texto;
  }
}

