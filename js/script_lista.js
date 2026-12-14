
const form = document.getElementById("formCompra");
const input = document.getElementById("itemInput");
const listasCategorias = document.getElementById("listasCategorias");

const totalItens = document.getElementById("totalItens");
const pendentes = document.getElementById("pendentes");
const comprados = document.getElementById("comprados");

let itens = [];

const categorias = {
    "Alimentos": [
        "arroz", "feijao", "macarrao", "carne",
        "frango", "peixe", "leite", "pao",
        "queijo", "ovo", "acucar", "sal",
        "cafe", "fruta", "banana", "maca",
        "tomate", "batata", "cebola",
        "farinha", "manteiga", "iogurte",
        "biscoito", "bolacha", "oleo",
        "suco", "refrigerante", "milho"
    ],

    "Limpeza": [
        "detergente", "sabao", "desinfetante",
        "agua sanitaria", "amaciante", "esponja",
        "vassoura", "rodo", "balde",
        "sabao em po", "limpador", "alcool",
        "desengordurante", "pano de chao"
    ],

    "Higiene Pessoal": [
        "shampoo", "condicionador", "sabonete",
        "creme dental", "escova de dente",
        "desodorante", "papel higienico",
        "fio dental", "absorvente",
        "creme hidratante", "protetor solar"
    ],

    "Outros": []
};

// Remove acentos para facilitar a identificação.
function normalizar(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

// Identifica automaticamente a categoria.
function identificarCategoria(nome) {
    const produto = normalizar(nome);

    for (const categoria in categorias) {
        if (categoria === "Outros") continue;

        const encontrado = categorias[categoria].some(palavra => {
            const termo = normalizar(palavra);

            return produto === termo ||
                produto.startsWith(termo + " ") ||
                produto.endsWith(" " + termo);
        });

        if (encontrado) {
            return categoria;
        }
    }

    return "Outros";
}

// Adiciona um produto.
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = input.value.trim();

    if (nome === "") {
        return;
    }

    const categoria = identificarCategoria(nome);

    const novoItem = {
        id: Date.now() + Math.random(),
        nome: nome,
        categoria: categoria,
        comprado: false
    };

    itens.push(novoItem);

    // Limpa o campo após inserir o produto.
    input.value = "";
    input.focus();

    atualizarLista();
});

// Exibe as listas organizadas.
function atualizarLista() {
    listasCategorias.innerHTML = "";

    const nomesCategorias = [
        "Alimentos",
        "Limpeza",
        "Higiene Pessoal",
        "Outros"
    ];

    nomesCategorias.forEach(categoria => {

        const itensCategoria = itens
            .filter(item => item.categoria === categoria)
            .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

        if (itensCategoria.length === 0) {
            return;
        }

        const div = document.createElement("div");
        div.className = "categoria";

        const titulo = document.createElement("h3");
        titulo.textContent = `${categoria} (${itensCategoria.length})`;

        const lista = document.createElement("ol");

        itensCategoria.forEach(item => {

            const li = document.createElement("li");

            if (item.comprado) {
                li.classList.add("comprado");
            }

            const conteudo = document.createElement("div");
            conteudo.className = "item-conteudo";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = item.comprado;
            checkbox.setAttribute(
                "aria-label",
                `Marcar ${item.nome} como comprado`
            );

            checkbox.addEventListener("change", function() {
                item.comprado = checkbox.checked;
                atualizarLista();
            });

            const nome = document.createElement("span");
            nome.className = "item-nome";
            nome.textContent = item.nome;

            const excluir = document.createElement("button");
            excluir.className = "btn-excluir";
            excluir.textContent = "Excluir";
            excluir.setAttribute(
                "aria-label",
                `Excluir ${item.nome}`
            );

            excluir.addEventListener("click", function() {
                itens = itens.filter(i => i.id !== item.id);
                atualizarLista();
            });

            conteudo.appendChild(checkbox);
            conteudo.appendChild(nome);
            conteudo.appendChild(excluir);

            li.appendChild(conteudo);
            lista.appendChild(li);
        });

        div.appendChild(titulo);
        div.appendChild(lista);

        listasCategorias.appendChild(div);
    });

    if (itens.length === 0) {
        listasCategorias.innerHTML =
            '<p class="vazio">Nenhum item adicionado ainda.</p>';
    }

    atualizarContadores();
}

// Atualiza a quantidade de produtos.
function atualizarContadores() {
    const quantidadeTotal = itens.length;

    const quantidadeComprados = itens.filter(
        item => item.comprado
    ).length;

    const quantidadePendentes =
        quantidadeTotal - quantidadeComprados;

    totalItens.textContent = quantidadeTotal;
    comprados.textContent = quantidadeComprados;
    pendentes.textContent = quantidadePendentes;
}

// Inicialização.
atualizarLista();
