const produtosLoja = [
    { id: 1, nome: "Notebook", preco: 3000},
    { id: 2, nome: "Mouse", preco: 100},
    { id: 3, nome: "Teclado", preco: 200},
    { id: 4, nome: "Placa de video", preco: 10000},
];

let produtosCarrinho = [];

function renderizarProdutos() {
    let lista = document.getElementById("lista-produtos");
    lista.innerHTML = " ";

    produtosLoja.forEach(produto => {
        let div = document.createElement("div");
        div.className = "product";

        div.innerHTML = `
        <span>${produto.nome} - R$ ${produto.preco}</span>
        <button onclick="adicionarAoCarrinho(${produto.id})">Adicionar</button>
        `;

        lista.appendChild(div);
    });

}

renderizarProdutos();

function adicionarAoCarrinho(id) {
    let produto = produtosLoja.find(prod => prod.id == id);

    const existente = produtosCarrinho.find(prod => prod.id == id);
    
    if(existente) {
        //aumentar a quantidade
        existente.quantidade++;
    }
    else{
        //criar o produto no carrinho
        produtosCarrinho.push(
            {
                //meu novo produto no carrinho
                id: produto.id,
                nome: produto.nome,
                preco: produto.preco,
                quantidade: 1
            }
        );
    }
    renderizarCarrinho();
}
function renderizarCarrinho () {
    const lista = document.getElementById("lista-carrinho");
    const total = document.getElementById("total");

    lista.innerHTML = "";

    let somaTotal = 0;

    produtosCarrinho.forEach(produto => {
        somaTotal = somaTotal +
            (produto.preco * produto.quantidade)
        
        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <span>${produto.nome} (x${produto.quantidade})
                - R$ ${produto.preco * produto.quantidade}
            </span>
            <div>
            <button onclick="mudarQuantidade(${produto.id}, 1)">
                +
            </button>
            <button onclick="mudarQuantidade(${produto.id}, -1)">
                -
            </button>
            <button onclick="removerProduto(${produto.id})">
                Remover
            </button>
            </div>
        `;

        lista.appendChild(div);
    });

    total.textContent = "total: R$ " + somaTotal;
}

function mudarQuantidade(id, valor) {
    produtosCarrinho = produtosCarrinho.map(produto => {
        if(id == produto.id){
            return{
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: produto.quantidade + valor
            }
        }
        return produto;
    }).filter(produto => produto.quantidade > 0);

    renderizarCarrinho();

}

function removerProduto(id) {
    produtosCarrinho = produtosCarrinho.filter(produto => produto.id != id);

renderizarCarrinho();
}

const btnLimpar = document.getElementById ("limpar");
btnLimpar.addEventListener("click", function (){
    if (produtosCarrinho.length > 0){
        produtosCarrinho = [];
        renderizarCarrinho();
    }
});

const btnComprar = document.getElementById("comprar");
btnComprar.addEventListener("click", function (){
    let textoAlerta = document.getElementById("texto-comprar");

    if(produtosCarrinho.length > 0){
        produtosCarrinho = [];
        renderizarCarrinho();

        textoAlerta.textContent = "Sucesso na compra!";
        textoAlerta.style.color = "green";
    }
    else{
        textoAlerta.textContent = "sem itens para comprar!";
        textoAlerta.style.color = "red";
    }
})