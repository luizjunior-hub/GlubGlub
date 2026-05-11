<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GlubGlub | Detalhes do Peixe</title>
    <link rel="stylesheet" href="style.css">
    
</head>
<body>

<a href="https://wa.me/5516981516077" class="whatsapp" target="_blank">💬</a>

<header>
    <div class="container nav">
        <a href="index.html" class="brand">
            <img src="images/logo.png" alt="Logo GlubGlub">
            <div class="brand-text">
                <h1>Glub<span>Glub</span></h1>
                <p>Peixes Ornamentais</p>
            </div>
        </a>
        <button class="menu-toggle" id="menuToggle">☰</button>
        <nav>
            <ul id="menu">
                <li><a href="index.html">Início</a></li>
                <li><a href="index.html#sobre">Sobre</a></li>
                <li><a href="index.html#catalogo">Catálogo</a></li>
                <li><a href="index.html#servicos">Serviços</a></li>
                <li><a href="index.html#produtos">Produtos</a></li>
                <li><a href="index.html#localizacao">Localização</a></li>
                <li><a href="index.html#contato">Contato</a></li>
            </ul>
        </nav>
    </div>
</header>

<main>
    <div class="container" id="detalhesContainer">
        <div class="loading">🐠 Carregando informações do peixe...</div>
    </div>
</main>

<footer>
    <div class="container footer-content">
        <p>© 2026 GlubGlub - Todos os direitos reservados</p>
        <div class="social">
            <a href="https://www.instagram.com/glub.glub.peixes/">Instagram</a>
        </div>
    </div>
</footer>

<script src="data.js"></script>
<script>
    // Menu mobile
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('nav');
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    // Carregar detalhes do peixe
    function carregarDetalhes() {
        const urlParams = new URLSearchParams(window.location.search);
        const peixeId = urlParams.get('id');
        
        if (!peixeId) {
            document.getElementById('detalhesContainer').innerHTML = `
                <div style="text-align:center;padding:50px;">
                    <h2 style="color:#ff7a00;">Peixe não encontrado!</h2>
                    <a href="index.html" class="btn">Voltar ao catálogo</a>
                </div>`;
            return;
        }
        
        const peixe = buscarPeixePorId(peixeId);
        
        if (!peixe) {
            document.getElementById('detalhesContainer').innerHTML = `
                <div style="text-align:center;padding:50px;">
                    <h2 style="color:#ff7a00;">Peixe não encontrado!</h2>
                    <p>O peixe que você procura não existe em nosso catálogo.</p>
                    <a href="index.html" class="btn">Voltar ao catálogo</a>
                </div>`;
            return;
        }
        
        const html = `
            <div class="detalhes-peixe">
                <div class="detalhes-header">
                    <h1>${peixe.nome}</h1>
                    <div class="cientifico">${peixe.nomeCientifico}</div>
                </div>
                <div class="detalhes-content">
                    <div class="detalhes-imagem">
                        <img src="${peixe.image}" alt="${peixe.nome}">
                    </div>
                    <div class="detalhes-info">
                        <div class="info-grupo">
                            <h3>📋 Informações Gerais</h3>
                            <div class="info-linha"><span class="info-label">Família:</span><span>${peixe.familia}</span></div>
                            <div class="info-linha"><span class="info-label">Origem:</span><span>${peixe.origem}</span></div>
                            <div class="info-linha"><span class="info-label">Tamanho adulto:</span><span>${peixe.tamanho}</span></div>
                            <div class="info-linha"><span class="info-label">Temperamento:</span><span>${peixe.temperamento}</span></div>
                            <div class="info-linha"><span class="info-label">Alimentação:</span><span>${peixe.alimentacao}</span></div>
                        </div>
                        <div class="info-grupo">
                            <h3>💧 Parâmetros da Água</h3>
                            <div class="info-linha"><span class="info-label">pH:</span><span>${peixe.ph}</span></div>
                            <div class="info-linha"><span class="info-label">Temperatura:</span><span>${peixe.temperatura}</span></div>
                            <div class="info-linha"><span class="info-label">Dureza:</span><span>${peixe.dureza}</span></div>
                        </div>
                        <div class="info-grupo">
                            <h3>📝 Descrição</h3>
                            <p>${peixe.descricao}</p>
                        </div>
                        <div class="info-grupo">
                            <h3>⭐ Nível de Cuidado</h3>
                            <p>${peixe.cuidado}</p>
                        </div>
                        <div class="info-grupo">
                            <h3>🤝 Compatibilidade</h3>
                            <p>${peixe.compatibilidade}</p>
                        </div>
                        <div class="preco-box">
                            <span class="preco">${peixe.preco}</span>
                            <span>ou em até 3x sem juros</span>
                        </div>
                        <div class="botoes-acao">
                            <a href="https://wa.me/5516981516077?text=Olá! Tenho interesse no peixe ${peixe.nome} (${peixe.nomeCientifico}) - ${peixe.preco}" class="btn-whatsapp" target="_blank">💬 Comprar via WhatsApp</a>
                            <a href="index.html" class="btn-voltar">← Voltar ao catálogo</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('detalhesContainer').innerHTML = html;
        document.title = `${peixe.nome} | GlubGlub Peixes Ornamentais`;
    }
    
    carregarDetalhes();
</script>
</body>
</html>