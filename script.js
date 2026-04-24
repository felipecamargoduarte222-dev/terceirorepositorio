const livros = [
  { id: 1, titulo: "Dom Casmurro", preco: 35.0 },
  { id: 2, titulo: "Clean Code", preco: 50.0 },
  { id: 3, titulo: "O Alquimista", preco: 42.0 },
  { id: 4, titulo: "JavaScript Eloquente", preco: 75.0 },
];

let carrinho = [];

// DOM
const listaLivrosHtml = document.getElementById("lista-livros");
const itensCarrinhoHtml = document.getElementById("itens-carrinho");
const valorTotalHtml = document.getElementById("valor-total");

// adicionar ao carrinho
function adicionarAoCarrinho(id) {
  const livro = livros.find((l) => l.id === id);
  if (!livro) return;

  carrinho.push(livro);
  atualizarInterfaceCarrinho();
}

// remover do carrinho (AGORA USANDO INDEX CERTO)
function removerDoCarrinho(index) {
  carrinho.splice(index, 1);
  atualizarInterfaceCarrinho();
}

// carregar catálogo
function carregarCatalogo() {
  listaLivrosHtml.innerHTML = "";

  livros.forEach((livro) => {
    const div = document.createElement("div");
    div.classList.add("livro-card");

    div.innerHTML = `
      <h3>${livro.titulo}</h3>
      <p>R$ ${livro.preco.toFixed(2)}</p>
      <button onclick="adicionarAoCarrinho(${livro.id})">
        Adicionar ao carrinho
      </button>
    `;

    listaLivrosHtml.appendChild(div);
  });
}

carregarCatalogo();

// atualizar carrinho
function atualizarInterfaceCarrinho() {
  itensCarrinhoHtml.innerHTML = "";

  let total = 0;

  carrinho.forEach((item, index) => {
    total += item.preco;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.titulo} - R$ ${item.preco.toFixed(2)}
      <button onclick="removerDoCarrinho(${index})">Remover</button>
    `;
    itensCarrinhoHtml.appendChild(li);
  });

  valorTotalHtml.innerHTML = `R$ ${total.toFixed(2)}`;
  if (total > 100) {
    valorTotalHtml.style.color = "red";
  } else {
    valorTotalHtml.style.color = "black";
  }
}
