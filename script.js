/*
 * ----------------------------------------------------
 * MUSEU VIRTUAL DE CONSOLES - JAVASCRIPT PRINCIPAL
 * Arquivo: script.js
 * ----------------------------------------------------
 *
 * Este script implementa:
 * 1. O "Banco de Dados" com a história e especificações de todos os consoles.
 * 2. Funcionalidade SPA (Single Page Application) para mostrar detalhes ao clicar.
 * 3. Filtragem por Geração.
 * 4. Destaque de Item na rolagem (Intersection Observer).
 */
document.addEventListener('DOMContentLoaded', () => {

    // --- Elementos DOM Principais ---
    const timelineContainer = document.querySelector('.timeline');
    const timelineItems = timelineContainer.querySelectorAll('.timeline-item');
    const generationTitles = timelineContainer.querySelectorAll('.timeline-titulo');
    const filterButtons = document.querySelectorAll('.filter-button');
    const timelineFilters = document.querySelector('.timeline-filters');
    
    // Elementos DOM da Página de Detalhes (SPA)
    const detailPage = document.getElementById('console-detail-page');
    const detailTitle = document.getElementById('detail-title');
    const detailSubtitle = document.getElementById('detail-subtitle');
    const detailContent = document.getElementById('detail-content');

    /*
     * ----------------------------------------------------
     * 1. BANCO DE DADOS DE CONSOLES (COMPLETO)
     * ----------------------------------------------------
     */
    const consoleData = {
        'magnavox-odyssey': {
            name: 'Magnavox Odyssey',
            subtitle: 'O "Pai" dos Consoles e o Início da Era dos Videogames.',
            year: 1972,
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Magnavox-Odyssey-Console-Set.png/2560px-Magnavox-Odyssey-Console-Set.png',
            history: `Lançado em 1972, o Magnavox Odyssey é amplamente reconhecido como o primeiro console doméstico de videogame comercial. Criado por Ralph Baer, conhecido como "o Pai dos Jogos Eletrônicos", ele usava cartuchos simples que eram essencialmente placas de circuito impresso que alteravam o comportamento do console, mas não continham processamento ou memória. Os gráficos eram rudimentares (pontos e linhas brancas), e o console vinha com sobreposições de plástico transparente para simular cenários na tela da TV.`,
            specs: [
                ['Designer', 'Ralph Baer'],
                ['Mídia', 'Cartuchos (placas de circuito simples)'],
                ['Gráficos', 'Gráficos rudimentares (pontos e linhas)'],
                ['Curiosidade', 'Acompanhava baralhos, fichas e dados para complementar a experiência de jogo.'],
            ]
        },
        'atari-pong': {
            name: 'Atari Pong',
            subtitle: 'A Popularização do Videogame Doméstico.',
            year: 1975,
            image: 'https://th.bing.com/th/id/R.8387ac50b2283ef02783593c3f7151a7?rik=hmAn8SWfhODUWg&pid=ImgRaw&r=0',
            history: `A versão doméstica do Pong, lançada pela Atari em 1975, foi um sucesso estrondoso, consolidando a indústria de consoles e trazendo o conceito de jogo eletrônico para o lar de milhões. Diferente do Odyssey, o Pong era dedicado a um único jogo (o tênis de mesa), mas sua simplicidade, preço e o marketing eficaz o tornaram um ícone cultural.`,
            specs: [
                ['Lançamento', '1975 (versão doméstica)'],
                ['Mídia', 'Dedicado (Jogo embutido)'],
                ['Controles', 'Dois controladores rotativos (paddles)'],
                ['Curiosidade', 'A Atari vendeu mais de 35.000 unidades do Pong na sua primeira versão doméstica.']
            ]
        },
        'atari-2600': {
            name: 'Atari 2600',
            subtitle: 'A Revolução dos Cartuchos Trocáveis.',
            year: 1977,
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Atari-2600-Wood-4Sw-Set.png/2560px-Atari-2600-Wood-4Sw-Set.png',
            history: `Originalmente chamado de Atari Video Computer System (VCS), o Atari 2600 é o console que definiu a segunda geração e popularizou o uso de cartuchos trocáveis. Foi responsável por grandes sucessos como Space Invaders e Pitfall!, mas também esteve no centro da "Crise dos Videogames de 1983" devido à saturação de jogos de baixa qualidade.`,
            specs: [
                ['CPU', 'MOS Technology 6507 (1.19 MHz)'],
                ['Memória RAM', '128 bytes'],
                ['Gráficos', 'Resolução de 160x192, 128 cores'],
                ['Curiosidade', 'Seu sucesso levou a Atari a ser comprada pela Warner Communications por 28 milhões de dólares.']
            ]
        },
        'colecovision': {
            name: 'ColecoVision',
            subtitle: 'O Poder dos Arcades em Casa.',
            year: 1982,
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/ColecoVision-wController-L.png/2560px-ColecoVision-wController-L.png',
            history: `Lançado em 1982, o ColecoVision foi projetado para oferecer uma experiência de jogo de arcade mais fiel em comparação com seus concorrentes da época. Ele vinha com o sucesso 'Donkey Kong' embutido e possuía a capacidade de rodar jogos do Atari 2600 através de um módulo de expansão.`,
            specs: [
                ['CPU', 'Zilog Z80A (3.58 MHz)'],
                ['Mídia', 'Cartucho'],
                ['Gráficos', 'Resolução de 256x192, 16 cores'],
                ['Curiosidade', 'Foi um dos poucos consoles a oferecer retrocompatibilidade com seu principal rival, o Atari 2600.']
            ]
        },
        'nes': {
            name: 'NES (Nintendinho)',
            subtitle: 'O Console que Reviveu a Indústria dos Videogames.',
            year: 1985,
            image: 'https://th.bing.com/th/id/R.1acab092cee311129fc06b5be338ca8f?rik=pBZx1F97MO%2be0w&riu=http%3a%2f%2fpluspng.com%2fimg-png%2fnes-png-nintendo-entertainment-system-console-png-3300.png&ehk=urNqJ5WBk1nN%2f%2f97Fgq1O1emDWr5D0zgfHrmiczTJU4%3d&risl=1&pid=ImgRaw&r=0',
            history: `Após o Crash de 1983, a Nintendo lançou o Nintendo Entertainment System (NES) nos EUA, disfarçando-o de 'sistema de entretenimento'. Ele introduziu a era de 8-bits, impulsionou a qualidade dos jogos (com Super Mario Bros. e Zelda) e implementou um rígido controle de qualidade para terceiros, salvando a indústria e definindo o padrão moderno de consoles.`,
            specs: [
                ['CPU', 'Ricoh 2A03 (1.79 MHz)'],
                ['Memória RAM', '2 KB'],
                ['Gráficos', '256x240, 52 cores'],
                ['Curiosidade', 'A Nintendo usou um "chip de autenticação" (Lockout Chip) para impedir jogos não licenciados.'],
            ]
        },
        'master-system': {
            name: 'Master System',
            subtitle: 'A Resposta da SEGA na Guerra dos 8-bits.',
            year: 1986,
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sega-Master-System-Set.png/2560px-Sega-Master-System-Set.png',
            history: `O Master System foi a principal resposta da SEGA ao domínio do NES. Embora tenha tido dificuldade em competir na América do Norte e Japão, ele se tornou um fenômeno estrondoso em mercados como o Brasil (graças à Tectoy) e em partes da Europa. O console é conhecido por jogos de alta qualidade como Phantasy Star e Alex Kidd in Miracle World.`,
            specs: [
                ['CPU', 'Zilog Z80 (3.58 MHz)'],
                ['Mídia', 'Cartucho, Sega Card'],
                ['Gráficos', '256x192, 64 cores'],
                ['Curiosidade', 'No Brasil, o Master System continuou sendo relançado e vendido por muitos anos após ser descontinuado globalmente.'],
            ]
        },
        'mega-drive': {
            name: 'Mega Drive',
            subtitle: 'O Poder do Blast Processing e a Guerra dos 16-bits.',
            year: 1989,
            image: 'https://th.bing.com/th/id/R.567e27ddf1e77c2b035c802dbd70507e?rik=J%2bpyBBly8GZD6w&pid=ImgRaw&r=0',
            history: `O Mega Drive (Genesis na América do Norte) deu início à épica "Guerra dos 16-bits" contra o Super Nintendo. A SEGA se posicionou como a alternativa "cool" e mais adulta, impulsionada pela velocidade de seu processador e por seu mascote, Sonic the Hedgehog. A rivalidade entre Mario e Sonic dominou o início dos anos 90.`,
            specs: [
                ['CPU', 'Motorola 68000 (7.6 MHz)'],
                ['Memória RAM', '64 KB (principal)'],
                ['Gráficos', '320x224, 512 cores'],
                ['Curiosidade', 'O "Blast Processing" era um termo de marketing para destacar a velocidade do console.'],
            ]
        },
        'super-nintendo': {
            name: 'Super Nintendo',
            subtitle: 'Inovação Gráfica com Modo 7 e o Sucesso dos RPGs.',
            year: 1991,
            image: 'https://www.denofgeek.com/wp-content/uploads/2021/05/SNES.png?fit=3700%2C1800',
            history: `O Super Nintendo (SNES) chegou um pouco depois do Mega Drive, mas rapidamente dominou o mercado graças à superioridade gráfica e sonora. Recursos como o Modo 7 permitiam efeitos de rotação e escala, criando profundidade 3D ilusória. Foi o berço de alguns dos melhores RPGs já feitos, como Final Fantasy VI e Chrono Trigger.`,
            specs: [
                ['CPU', 'Ricoh 5A22 (3.58 MHz)'],
                ['Memória RAM', '128 KB'],
                ['Gráficos', '512x448, 32.768 cores'],
                ['Curiosidade', 'Vários chips internos (como Super FX) eram usados nos cartuchos para aprimorar o desempenho.'],
            ]
        },
        'ps1': {
            name: 'PlayStation 1',
            subtitle: 'A Revolução do CD-ROM e a Ascensão da Sony.',
            year: 1995,
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/PSX-Console-wController.png/1024px-PSX-Console-wController.png',
            history: `O PlayStation 1, originalmente um projeto em parceria com a Nintendo para um acessório de CD-ROM, foi o console que popularizou os gráficos 3D poligonais e a mídia CD. A transição do cartucho para o CD permitiu jogos maiores, trilhas sonoras orquestradas e cenas cinematográficas (full motion video), tirando a liderança da Nintendo e da SEGA.`,
            specs: [
                ['CPU', 'MIPS R3000A (33.8 MHz)'],
                ['Mídia', 'CD-ROM'],
                ['Memória RAM', '2 MB'],
                ['Curiosidade', 'Foi o primeiro console a vender mais de 100 milhões de unidades.'],
            ]
        },
        'nintendo-64': {
            name: 'Nintendo 64',
            subtitle: 'A Era 3D da Nintendo e o Joystick Analógico.',
            year: 1996,
            image: 'https://upload.wikimedia.org/wikipedia/commons/0/02/N64-Console-Set.png',
            history: `Em vez de adotar o CD-ROM, o Nintendo 64 manteve os cartuchos, focando em tempos de carregamento rápidos e resistência à pirataria. Ele inovou com um joystick analógico e botões Z-trigger, essenciais para a jogabilidade em ambientes 3D, sendo o console de títulos revolucionários como Super Mario 64 e The Legend of Zelda: Ocarina of Time.`,
            specs: [
                ['CPU', 'MIPS R4300i (93.75 MHz)'],
                ['Mídia', 'Cartucho'],
                ['Memória RAM', '4 MB (Rambus RDRAM)'],
                ['Curiosidade', 'O console foi crucial para definir o padrão de controle moderno com o manípulo analógico e o rumble pack (vibracall).'],
            ]
        },
        'ps2': {
            name: 'PlayStation 2',
            subtitle: 'O Console Mais Vendido de Todos os Tempos.',
            year: 2000,
            image: 'https://upload.wikimedia.org/wikipedia/commons/1/11/PS2-Slim-Console-Set.png',
            history: `O PlayStation 2 não foi apenas um console de jogos; foi o dispositivo que trouxe o DVD (Digital Versatile Disc) para as casas de milhões de pessoas. Com retrocompatibilidade com o PS1, um vasto catálogo de jogos e seu preço acessível como leitor de DVD, ele se tornou o console de mesa mais vendido da história, com mais de 155 milhões de unidades.`,
            specs: [
                ['CPU', 'Emotion Engine (294 MHz)'],
                ['Mídia', 'DVD-ROM, CD-ROM'],
                ['Memória RAM', '32 MB (RDRAM)'],
                ['Curiosidade', 'Seu lançamento foi a principal razão pela qual o DVD se tornou o formato de vídeo doméstico dominante.'],
            ]
        },
        'gamecube': {
            name: 'GameCube',
            subtitle: 'Foco na Jogabilidade e Exclusivos de Qualidade.',
            year: 2001,
            image: 'https://www.pngkey.com/png/full/229-2293834_gamecube-png.png',
            history: `O GameCube, o concorrente da Nintendo na sexta geração, era mais compacto e focado em um design amigável. Utilizava mini-DVDs e tinha um hardware poderoso. Embora não tenha alcançado o sucesso comercial do PS2, ele é reverenciado por uma biblioteca de jogos exclusiva e de alta qualidade, como Metroid Prime, The Legend of Zelda: The Wind Waker e Super Smash Bros. Melee.`,
            specs: [
                ['CPU', 'IBM PowerPC "Gekko" (485 MHz)'],
                ['Mídia', 'MiniDVD (8 cm)'],
                ['Memória RAM', '43 MB (total)'],
                ['Curiosidade', 'Foi o primeiro console da Nintendo a abandonar os cartuchos em favor do disco óptico.'],
            ]
        },
        'ps3': {
            name: 'PlayStation 3',
            subtitle: 'A Era High Definition e o Início da Rede Digital.',
            year: 2006,
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/PS3-slim-console.png/2560px-PS3-slim-console.png',
            history: `O PS3 foi lançado como um sistema de entretenimento completo, integrando jogos, filmes Blu-ray e a PlayStation Network. Inicialmente, seu preço alto e a complexidade do processador Cell o tornaram difícil de desenvolver, mas ele se recuperou com o lançamento do modelo Slim e de exclusivos como The Last of Us e Uncharted.`,
            specs: [
                ['CPU', 'Cell Broadband Engine (3.2 GHz)'],
                ['Mídia', 'Blu-ray, DVD, CD'],
                ['Memória RAM', '256 MB XDR DRAM'],
                ['Curiosidade', 'O PS3 foi um dos principais promotores e o primeiro leitor de Blu-ray acessível do mercado.'],
            ]
        },
        'xbox-360': {
            name: 'Xbox 360',
            subtitle: 'Pioneirismo Online com Xbox Live e Kinect.',
            year: 2005,
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Xbox-360-Pro-wController.png/1370px-Xbox-360-Pro-wController.png',
            history: `Lançado um ano antes de seus concorrentes, o Xbox 360 estabeleceu o padrão para jogos online com a robusta plataforma Xbox Live. Foi o primeiro console a popularizar a jogabilidade em alta definição (HD) e, posteriormente, inovou com o Kinect, um sensor de movimento que dispensava controles de mão, visando um público casual.`,
            specs: [
                ['CPU', 'IBM PowerPC Tri-Core (3.2 GHz)'],
                ['Mídia', 'DVD-ROM'],
                ['Memória RAM', '512 MB GDDR3'],
                ['Curiosidade', 'O console sofreu com o famoso problema de hardware "Red Ring of Death" (Anel Vermelho da Morte) no início de sua vida.'],
            ]
        },
        'ps4': {
            name: 'PlayStation 4',
            subtitle: 'Foco no Jogador e Compartilhamento Social.',
            year: 2013,
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/PS4-Console-wDS4.png/1280px-PS4-Console-wDS4.png',
            history: `O PS4 focou em ser um console "para jogadores", revertendo a complexidade do PS3 e se tornando uma plataforma fácil de desenvolver. O botão "Share" no controle (DualShock 4) incentivou o compartilhamento de conteúdo, alinhado à ascensão de plataformas como Twitch e YouTube. Tornou-se o console dominante da oitava geração.`,
            specs: [
                ['CPU', 'AMD "Jaguar" 8-Core (1.6 GHz)'],
                ['Mídia', 'Blu-ray'],
                ['Memória RAM', '8 GB GDDR5'],
                ['Curiosidade', 'O PS4 foi lançado por um preço US$100 mais baixo que seu rival, o Xbox One, no lançamento.'],
            ]
        },
        'xbox-one': {
            name: 'Xbox One',
            subtitle: 'O Ecossistema de Jogos e o Xbox Game Pass.',
            year: 2013,
            image: 'https://msftstories.thesourcemediaassets.com/sites/42/2019/04/xboxsemdisco1-5cb629801e3ea-960x608.png',
            history: `Inicialmente lançado com uma ênfase polêmica em recursos de mídia e conexão permanente, o Xbox One se reestruturou ao longo dos anos. Ele se destacou com serviços inovadores como o **Xbox Game Pass**, uma biblioteca de jogos por assinatura que mudou o modelo de consumo da indústria.`,
            specs: [
                ['CPU', 'AMD "Jaguar" 8-Core (1.75 GHz)'],
                ['Mídia', 'Blu-ray'],
                ['Memória RAM', '8 GB DDR3'],
                ['Curiosidade', 'O console usava o sensor Kinect 2.0 (vendido separadamente na maioria das versões) para comandos de voz e gestos.'],
            ]
        },
        'ps5': {
            name: 'PlayStation 5',
            subtitle: 'Velocidade SSD, Áudio 3D e o Controle DualSense.',
            year: 2020,
            image: 'https://mightyskins.com/cdn/shop/collections/SOPS5CMB_1200x1200.png?v=1635773881?product-images=xs',
            history: `O PS5 definiu a nona geração com seu SSD ultrarrápido, eliminando praticamente os tempos de carregamento e permitindo novos designs de mundo aberto. O controle DualSense trouxe inovações revolucionárias como o feedback tátil e os gatilhos adaptáveis, oferecendo uma nova camada de imersão tátil nos jogos.`,
            specs: [
                ['CPU', 'AMD Zen 2 8x Cores (até 3.5 GHz)'],
                ['Mídia', 'Blu-ray 4K UHD'],
                ['SSD', '825 GB Custom NVMe SSD'],
                ['Curiosidade', 'O console é notavelmente grande devido ao seu sistema de resfriamento avançado.'],
            ]
        },
        'xbox-series-x': {
            name: 'Xbox Series X',
            subtitle: 'Poder Bruto, Retrocompatibilidade e Game Pass.',
            year: 2020,
            image: 'https://cms-assets.xboxservices.com/assets/68/a0/68a0e50d-0d13-42b1-8498-e55cef8a9133.png?n=642227_Hero-Gallery-0_A2_857x676.png',
            history: `O Xbox Series X foi promovido como o console mais poderoso de sua geração, focado em alta fidelidade gráfica (4K) e desempenho (até 120 FPS). O recurso Quick Resume e a retrocompatibilidade estendida para milhares de jogos antigos, combinados com o Game Pass, definiram sua proposta de valor.`,
            specs: [
                ['CPU', 'AMD Zen 2 8x Cores (até 3.8 GHz)'],
                ['Mídia', 'Blu-ray 4K UHD'],
                ['SSD', '1 TB Custom NVMe SSD'],
                ['Curiosidade', 'Seu design em torre foi pensado para otimizar o fluxo de ar e a refrigeração do console.'],
            ]
        }
    };
    // FIM BANCO DE DADOS DE CONSOLES


    /*
     * ----------------------------------------------------
     * 2. FUNÇÕES CORE (FILTRO, OBSERVER, SPA)
     * ----------------------------------------------------
     */

    /**
     * FUNÇÃO DE FILTRAGEM POR GERAÇÃO
     * Torna a função global para ser chamada diretamente pelos botões onclick no HTML.
     */
    window.filterTimeline = (generation) => {
        // Atualiza o estado visual do botão ativo
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.textContent.includes(generation) || (generation === 'all' && btn.textContent.includes('Todas'))) {
                btn.classList.add('active');
            }
        });
        
        // Lógica de exibição/ocultação
        if (generation === 'all') {
            generationTitles.forEach(title => title.style.display = 'block');
            timelineItems.forEach(item => item.style.display = 'block');
            return;
        }

        generationTitles.forEach(title => title.style.display = 'none');
        timelineItems.forEach(item => item.style.display = 'none');

        let isTargetGeneration = false;
        
        // Percorre a lista para mostrar apenas os itens da geração selecionada
        timelineContainer.childNodes.forEach(node => {
            if (node.nodeType === 1) { 
                if (node.classList.contains('timeline-titulo')) {
                    isTargetGeneration = node.textContent.trim().includes(generation);
                    if (isTargetGeneration) {
                        node.style.display = 'block';
                    }
                } else if (node.classList.contains('timeline-item') && isTargetGeneration) {
                    node.style.display = 'block';
                }
            }
        });
    };
    
    /**
     * Intersection Observer para Destaque de Item na Tela
     * Adiciona/remove a classe 'active' nos itens que estão no centro da viewport.
     */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 
    };

    const timelineObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                entry.target.classList.remove('active');
            }
        });
    }, observerOptions);

    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });


    /**
     * Monta e exibe a página de detalhes de um console (MODO SPA).
     */
    function showConsoleDetail(consoleId) {
        const data = consoleData[consoleId];
        
        if (!data) {
            alert('Detalhes do console não encontrados!');
            return;
        }
        
        // 1. Esconde a Linha do Tempo e os Filtros
        timelineContainer.style.display = 'none';
        timelineFilters.style.display = 'none';
        
        // 2. Preenche os dados do Cabeçalho
        detailTitle.textContent = data.name;
        detailSubtitle.textContent = `${data.subtitle} Lançado em ${data.year}.`;

        // 3. Monta a Tabela de Especificações
        let specsHtml = '<h2 class="section-title">Ficha Técnica</h2>';
        specsHtml += '<table class="specs-table"><tbody>';
        data.specs.forEach(([key, value]) => {
            specsHtml += `<tr><th>${key}</th><td>${value}</td></tr>`;
        });
        specsHtml += '</tbody></table>';

        // 4. Monta o Conteúdo Final (História + Tabela)
        const contentHtml = `
            <img src="${data.image}" alt="${data.name}" class="detail-image">
            
            <h2>História e Legado</h2>
            <p>${data.history}</p>
            
            ${specsHtml}
        `;

        detailContent.innerHTML = contentHtml;
        
        // 5. Exibe a Página de Detalhes
        detailPage.style.display = 'block';
        window.scrollTo(0, 0); // Rola para o topo da nova página
    }
    
    /**
     * Volta para a visualização da Linha do Tempo (chamada pelo botão "Voltar").
     * Torna a função global para ser chamada diretamente pelo botão no HTML.
     */
    window.showTimeline = () => {
        detailPage.style.display = 'none';
        timelineContainer.style.display = 'block';
        timelineFilters.style.display = 'block';
        window.scrollTo(0, 0); 
    }

    /*
     * ----------------------------------------------------
     * 3. CONFIGURAÇÃO DE EVENT LISTENERS
     * ----------------------------------------------------
     */

    // Adiciona o evento de clique SPA a cada link de console.
    timelineItems.forEach(item => {
        const link = item.querySelector('.console-link');
        const consoleBlock = item.querySelector('.timeline-content.image-block');
        
        if (link && consoleBlock) {
            // Remove o comportamento padrão do link para usar o modo SPA
            link.removeAttribute('href');
            link.style.cursor = 'pointer'; 
            
            link.addEventListener('click', (event) => {
                event.preventDefault(); 
                const consoleId = consoleBlock.getAttribute('data-console-id');
                showConsoleDetail(consoleId);
            });
        }
    });
    
    // Inicializa o filtro e o Intersection Observer
    window.filterTimeline('all');
});