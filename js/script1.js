function verificarPaciente() {

    // Capturar os valores digitados
    let nome = document.getElementById("nome").value.trim();
    let idade = document.getElementById("idade").value;

    // Localizar o campo de resultado
    let resultado = document.getElementById("resultado");

    // Verificar se os campos estão preenchidos
    if (nome === "" || idade === "") {

        resultado.innerHTML = "⚠️ Preencha todos os campos!";
        resultado.className = "erro";

    } else if (Number(idade) <= 0 || !Number.isInteger(Number(idade))) {

        resultado.innerHTML = "❌ Digite uma idade válida!";
        resultado.className = "erro";

    } else if (Number(idade) < 18) {

        resultado.innerHTML =
            "👶 Olá, " + nome + "! Paciente menor de idade.";

        resultado.className = "sucesso";

    } else {

        resultado.innerHTML =
            "🎉 Olá, " + nome + "! Paciente maior de idade.";

        resultado.className = "sucesso";
    }
}