// VARIÁVEL GLOBAL PARA ARMAZENAR TODOS OS PRODUTOS
let todosProdutos = [];

// --- Lógica do Carrinho ---
const contadorElemento = document.querySelector('#contagem'); 
let carrinho = [];

function carregarCarrinho() {
    const carrinhoString = localStorage.getItem('carrinho');
    if (carrinhoString) {
        carrinho = JSON.parse(carrinhoString);
    }
    atualizarContador();
}

function atualizarContador() {
    let totalItens = carrinho.reduce((total, item) => total + (item.quantidade || 1), 0);
    contadorElemento.textContent = totalItens;
}

function adicionarAoCarrinho(event) {
    const botaoClicado = event.target.closest('.btn-adicionar'); 
    
    if (!botaoClicado) return; 

    const idProduto = botaoClicado.dataset.id;
    const nomeProduto = botaoClicado.dataset.nome;
    const precoProduto = parseFloat(botaoClicado.dataset.preco); 

    const produtoExistente = carrinho.find(item => item.id === idProduto);

    if (produtoExistente) {
        produtoExistente.quantidade += 1;
    } else {
        const novoProduto = {
            id: idProduto,
            nome: nomeProduto,
            preco: precoProduto,
            quantidade: 1 
        };
        carrinho.push(novoProduto);
    }

    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarContador();
}


// ------------------------------------------------------------------
// --- Funções de Renderização e Carregamento de Dados ---
// ------------------------------------------------------------------

function criarCardProduto(produto) {
    const precoFormatado = produto.preco.toFixed(2).replace('.', ','); 
    
    return `
        <div class="produto-card" id="produto-${produto.id}">
            <div class="produto-imagem">
                <img src="${produto.imagem}" alt="${produto.nome}">
            </div>
            <h3>${produto.nome}</h3>
            <p class="preco">${precoFormatado} €</p>
            <button class="btn-adicionar" data-id="${produto.id}" data-nome="${produto.nome}" data-preco="${produto.preco}">
                <i class="fas fa-plus-circle"></i> Adicionar ao Carrinho
            </button>
        </div>
    `;
}

function renderizarProdutosIniciais() {
    
    const airmaxContainer = document.getElementById('produtos-carousel-airmax');
    const dunkContainer = document.getElementById('produtos-carousel-dunk');
    const newbalanceContainer = document.getElementById('produtos-carousel-newbalance');
    
    // Filtra e renderiza Air Max
    const airmaxProdutos = todosProdutos.filter(p => p.colecao === 'airmax');
    if (airmaxContainer) airmaxContainer.innerHTML = airmaxProdutos.map(criarCardProduto).join('');
    
    // Filtra e renderiza Dunk
    const dunkProdutos = todosProdutos.filter(p => p.colecao === 'dunk');
    if (dunkContainer) dunkContainer.innerHTML = dunkProdutos.map(criarCardProduto).join('');
    
    // Filtra e renderiza New Balance
    const newbalanceProdutos = todosProdutos.filter(p => p.colecao === 'newbalance');
    if (newbalanceContainer) newbalanceContainer.innerHTML = newbalanceProdutos.map(criarCardProduto).join('');

    // Re-adiciona listeners e configura carrosséis
    document.querySelectorAll('.btn-adicionar').forEach(botao => {
        botao.addEventListener('click', adicionarAoCarrinho);
    });
    
    // Configura os botões de navegação
    setupCarousel('#produtos-carousel-airmax', '#prevBtn-airmax', '#nextBtn-airmax');
    setupCarousel('#produtos-carousel-dunk', '#prevBtn-dunk', '#nextBtn-dunk');
    setupCarousel('#produtos-carousel-newbalance', '#prevBtn-newbalance', '#nextBtn-newbalance');
}

async function carregarProdutos() {
    try {
        const response = await fetch('produtos.json');
        
        if (!response.ok) {
            throw new Error(`Erro ao buscar dados: ${response.status}`);
        }
        
        todosProdutos = await response.json(); 
        
        renderizarProdutosIniciais();
        
    } catch (error) {
        console.error("Falha ao carregar os dados dos produtos:", error);
    }
}


// ------------------------------------------------------------------
// --- Lógica do Carrossel (Ajustada para Estabilidade) ---
// ------------------------------------------------------------------

function setupCarousel(carouselId, prevBtnId, nextBtnId) {
    const carousel = document.querySelector(carouselId);
    const prevBtn = document.querySelector(prevBtnId);
    const nextBtn = document.querySelector(nextBtnId);

    if (!carousel || !prevBtn || !nextBtn) {
        console.error(`Não foi possível configurar o carrossel: ${carouselId}`);
        return;
    } 

    const getScrollAmount = () => {
        // Encontra o primeiro card dentro do container
        const card = carousel.querySelector('.produto-card');
        
        // Retorna a largura do card + o gap (20px) para rolar 1 item por vez
        return card ? card.offsetWidth + 20 : carousel.offsetWidth; 
    };

    nextBtn.addEventListener('click', () => {
        const scrollValue = getScrollAmount();
        carousel.scrollBy({
            left: scrollValue, 
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        const scrollValue = getScrollAmount();
        carousel.scrollBy({
            left: -scrollValue,
            behavior: 'smooth'
        });
    });
}


// ------------------------------------------------------------------
// --- Inicialização da Aplicação ---
// ------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    carregarCarrinho();
    carregarProdutos(); 
});