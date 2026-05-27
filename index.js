// Usando lista vazia pra armazenar todos os itens adicionados ao pedido
let pedido = [];

// Função responsável por adicionar um item ao pedido
function adicionarPedido(nome, preco){
  pedido.push({ nome, preco }); // Adiciona um objeto com nome e preço dentro da array pedido
  atualizarPedido(); // Atualiza a lista e o total do pedido na tela
}

// Função responsável por atualizar a lista e o total do pedido
function atualizarPedido(){
  // Selecionando os elementos do HTML
  const lista = document.getElementById("listaPedido");
  const mensagemCombo = document.getElementById("mensagemCombo");

  // Limpa a lista antes de apresentar na tela
  lista.innerHTML = "";

  // Variável responsável por armazenar o valor total do pedido
  let total = 0;

  // Usando forEach pra percorrer todos os itens do pedido
  pedido.forEach((item, index) => {
    total += item.preco; // Soma o preço do item ao total

    // Manipulando o HTML com innerHTML
    lista.innerHTML += `
      <li>
          ${item.nome} - R$ ${item.preco.toLocaleString("pt-BR", {minimumFractionDigits: 2})}
          <button onclick="removerItem(${index})">Remover</button>
      </li>
    `;
  });

// VERIFICA COMBOS
// Procurando se algum hamburguer foi acrescentando ao pedido
const hamburguer = pedido.find(item => item.nome.includes("Clássico") || item.nome.includes("Barbecue") || item.nome.includes("Veggie"));
// Procurando se a batata foi acrescentanda ao pedido
const batata = pedido.find(item => item.nome.includes("Batata"));
// Procurando se o refrigerante foi acrescentando ao pedido
const refrigerante = pedido.find(item => item.nome.includes("Refrigerante"));
// Procurando se o suco foi acrescentando ao pedido
const suco = pedido.find(item => item.nome.includes("Suco"));

// Variável responsável por armazenar o valor total do desconto aplicado
let desconto = 0;

// COMBO REFRIGERANTE
// Se o pedido possuir hamburguer + batata + refrigerante...
if(hamburguer && batata && refrigerante){
  const valorCombo = hamburguer.preco + batata.preco + refrigerante.preco;

  desconto = valorCombo - 35;

  total -= desconto;

  mensagemCombo.innerHTML =
    `🎉 Combo aplicado! Você economizou R$ ${desconto.toLocaleString("pt-BR", {minimumFractionDigits: 2})}`;
}

// COMBO SUCO
// Se o pedido possuir hamburguer + batata + suco...
else if(hamburguer && batata && suco){
  const valorCombo = hamburguer.preco + batata.preco + suco.preco;

  desconto = valorCombo - 36;

  total -= desconto;

  mensagemCombo.innerHTML =
    `🎉 Combo aplicado! Você economizou R$ ${desconto.toLocaleString("pt-BR", {minimumFractionDigits: 2})}`;
}
// Caso não se enquadre em nenhum dos combos
else {
  mensagemCombo.innerHTML = "";
}

// Atualiza o valor total do pedido na tela
  document.getElementById("totalPedido").innerHTML =
      `<strong>Total:</strong> R$ ${total.toLocaleString("pt-BR", {minimumFractionDigits: 2})}`;
}

// Função responsável por remover itens do pedido através do índice da array
function removerItem(index){
  pedido.splice(index, 1);
  atualizarPedido();
}

// Função responsável pelos filtros dos produtos
function filtrarProdutos(categoria){
  const cards = document.querySelectorAll(".card"); // Selecionando todas as classes card

  // Percorrendo todas as classes card selecionadas
  cards.forEach(card => {
    if(categoria === "todos"){ // Se a categoria for igual a todos...
      card.style.display = "flex"; /// exibe todos os cards
      return;
    }

    if(card.classList.contains(categoria)){ // Se o card contém uma categoria...
      card.style.display = "flex"; // exibe o card da categoria escolhida
    } else {
      card.style.display = "none"; // e esconde os demais cards
    }
  });
}