// --- Lógica do Carrinho (Início) ---

const botoesAdicionar = document.querySelectorAll('.btn-adicionar');
const contadorElemento = document.querySelector('#contagem'); 
let carrinho = [];

// Funções do Carrinho (Mantidas)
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
    console.log(`Produto adicionado: ${nomeProduto}. Total de itens: ${carrinho.length}`);
}

// Adiciona o event listener a todos os botões de adicionar
botoesAdicionar.forEach(botao => {
    botao.addEventListener('click', adicionarAoCarrinho);
});

// Inicializa o carrinho ao carregar a página
carregarCarrinho();


// --- Lógica do Carrossel (Início) ---

// Função genérica para configurar qualquer carrossel
function setupCarousel(carouselId, prevBtnId, nextBtnId) {
    const carousel = document.querySelector(carouselId);
    const prevBtn = document.querySelector(prevBtnId);
    const nextBtn = document.querySelector(nextBtnId);

    if (!carousel || !prevBtn || !nextBtn) {
        console.warn(`Elementos do carrossel não encontrados para IDs: ${carouselId}, ${prevBtnId}, ${nextBtnId}`);
        return; 
    }

    // Calcula o valor da rolagem (largura do card + novo gap de 30px)
    const getScrollAmount = () => {
        const card = carousel.querySelector('.produto-card');
        if (!card) return 350; // Valor padrão de fallback
        return card.offsetWidth + 30; // Largura do card + gap (30px)
    };

    // Navegação para a Direita (Próximo)
    nextBtn.addEventListener('click', () => {
        const scrollValue = getScrollAmount() * 3; // Rola 3 cards por vez
        carousel.scrollBy({
            left: scrollValue, 
            behavior: 'smooth'
        });
    });

    // Navegação para a Esquerda (Anterior)
    prevBtn.addEventListener('click', () => {
        const scrollValue = getScrollAmount() * 3; // Rola 3 cards por vez
        carousel.scrollBy({
            left: -scrollValue,
            behavior: 'smooth'
        });
    });
}

// Configura o Carrossel da Linha Air Max
setupCarousel('#produtos-carousel-airmax', '#prevBtn-airmax', '#nextBtn-airmax');

// Configura o Carrossel da Linha Dunk
setupCarousel('#produtos-carousel-dunk', '#prevBtn-dunk', '#nextBtn-dunk');