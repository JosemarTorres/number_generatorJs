// Obtém o botão que será usado para iniciar a geração do número.
const button = document.getElementById("generate");

// Adiciona uma função que será executada quando o botão for clicado.
button.addEventListener("click", () => {
  // Obtém e transforma os valores dos campos em números inteiros.
  const min = parseInt(document.getElementById("min").value);
  const max = parseInt(document.getElementById("max").value);

  // Gera um número aleatório entre os valores mínimo e máximo informados.
  let result = Math.floor(Math.random() * (max - min + 1))  +min;

  // Verifica se o resultado não é um número válido.
  if(isNaN(result)) {
    result = "Valor inválido"
  }

  // Mostra o resultado no elemento <span> dentro da área de resultado.
  document.querySelector("#result > span"). textContent = result;
})