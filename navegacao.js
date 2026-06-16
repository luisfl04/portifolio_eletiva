
// 1. Defina a ordem exata das suas páginas aqui
const ordemDasPaginas = [
    'index.html',
    'imagens_prompts.html',
    'glitch_art.html',
    'css_art.html'
];

document.addEventListener("DOMContentLoaded", () => {
    // 2. Captura o nome do arquivo atual da URL
    let caminhoAtual = window.location.pathname;
    let paginaAtual = caminhoAtual.split('/').pop();

    // Se a URL estiver vazia (ex: localhost:3000/), assume que é o index
    if (paginaAtual === '') {
        paginaAtual = 'index.html';
    }

    // 3. Descobre a posição (índice) da página atual no array
    let indiceAtual = ordemDasPaginas.indexOf(paginaAtual);

    // Se a página não estiver no array (prevenção de erros), assume o início
    if (indiceAtual === -1) {
        indiceAtual = 0;
    }

    // 4. Captura os elementos HTML
    const btnVoltar = document.getElementById('btn-voltar');
    const itemVoltar = document.getElementById('item-voltar'); // A tag <li>

    const btnAvancar = document.getElementById('btn-avancar');
    const itemAvancar = document.getElementById('item-avancar'); // A tag <li>

    // 5. Lógica do botão "Voltar"
    if (indiceAtual > 0) {
        btnVoltar.href = ordemDasPaginas[indiceAtual - 1];
    } else {
        // Desativa o botão se for a primeira página
        itemVoltar.classList.add('disabled');
        btnVoltar.setAttribute('aria-disabled', 'true');
        btnVoltar.removeAttribute('href'); // Remove o href para inativar no teclado
    }

    // 6. Lógica do botão "Avançar"
    if (indiceAtual < ordemDasPaginas.length - 1) {
        btnAvancar.href = ordemDasPaginas[indiceAtual + 1];
    } else {
        // Desativa o botão se for a última página
        itemAvancar.classList.add('disabled');
        btnAvancar.setAttribute('aria-disabled', 'true');
        btnAvancar.removeAttribute('href');
    }
});

document.addEventListener('DOMContentLoaded', function () {
    // 1. Captura os elementos HTML
    const carouselEl = document.getElementById('carouselEsquemasDados');
    const legendaArea = document.getElementById('areaLegendaCarousel');

    // 2. Função para atualizar a legenda baseada no slide ativo
    function atualizarLegenda() {
        // Encontra o item que está ativo no momento
        const activeItem = carouselEl.querySelector('.carousel-item.active');
        // Lê o conteúdo do atributo data-bs-caption
        const captionText = activeItem.getAttribute('data-bs-caption');
        // Atualiza o texto da área de legenda
        legendaArea.innerText = captionText;
    }

    // 3. Inicializa a legenda no carregamento da página
    atualizarLegenda();

    // 4. Adiciona um ouvinte de evento do Bootstrap
    // 'slid.bs.carousel' dispara APÓS a transição do slide terminar.
    carouselEl.addEventListener('slid.bs.carousel', function () {
        atualizarLegenda();
    });
});