document.getElementById("testar").addEventListener("click", () => {
  const regexInput = document.getElementById("regex").value.trim();
  const flagsInput = document.getElementById("flags").value.trim();
  const texto = document.getElementById("texto").value;

  const resultadoDiv = document.getElementById("resultado");
  const realcadoDiv = document.getElementById("realcado");

  // Se não tiver nada digitado
  if (!regexInput) {
    resultadoDiv.innerHTML = `<span style="color:#f87171">Digite uma expressão regular.</span>`;
    realcadoDiv.innerHTML = texto;
    return;
  }

  // Garantir flags válidas (somente g i m s u y)
  const flags = flagsInput.replace(/[^gimsuy]/gi, "");

  let regex;

  // Criar a RegExp com tratamento seguro
  try {
    regex = new RegExp(regexInput, flags);
  } catch (e) {
    resultadoDiv.innerHTML = `<span style="color:#f87171">Erro na expressão regular.</span>`;
    realcadoDiv.innerHTML = texto;
    return;
  }

  // Executar busca
  const matches = [...texto.matchAll(regex)];

  if (matches.length === 0) {
    resultadoDiv.innerHTML = `<span style="color:#f87171">Nenhum match encontrado.</span>`;
    realcadoDiv.innerHTML = texto;
    return;
  }

  resultadoDiv.innerHTML = `<strong>${matches.length}</strong> ocorrência(s) encontrada(s).`;

  // DESTACAR MATCHES
  let resultadoHTML = texto;
  const regexGlobal = new RegExp(regexInput, flags.includes("g") ? flags : flags + "g");

  resultadoHTML = resultadoHTML.replace(regexGlobal, (m) => {
    return `<span class="marca">${m}</span>`;
  });

  realcadoDiv.innerHTML = resultadoHTML;
});
