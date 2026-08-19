// Dados das 3 perguntas, opções e respostas
const storyData = [
    {
        title: "Você decide o futuro da IA",
        text: "Assim que saiu da escola você se depara com uma nova tecnologia, um chat que consegue responder todas as dúvidas que uma pessoa pode ter, ele também gera imagens e áudios hiper-realistas. Qual o primeiro pensamento?",
        options: [
            { 
                text: "Isso é assustador!", 
                response: "É natural ter receio. Com grande poder vêm grandes responsabilidades. Precisamos debater ética e limites antes que a tecnologia saia do controle." 
            },
            { 
                text: "Isso é maravilhoso!", 
                response: "O otimismo é o motor da inovação! Essa ferramenta tem um potencial gigante para democratizar o conhecimento e ajudar na criatividade humana." 
            }
        ]
    },
    {
        title: "O Dilema da Escola",
        text: "Um colega de classe usou essa mesma IA para fazer o trabalho final de história inteiro e tirou a nota máxima sem ler uma página do livro. O que você acha disso?",
        options: [
            { 
                text: "Foi muito esperto!", 
                response: "Ele pode ter ganhado tempo agora, mas a longo prazo, terceirizar o pensamento para a máquina pode prejudicar seu próprio desenvolvimento crítico." 
            },
            { 
                text: "Isso é injusto!", 
                response: "A preocupação é válida. O objetivo da escola é o processo de aprendizado, não apenas o produto final. O sistema de avaliação precisará mudar." 
            }
        ]
    },
    {
        title: "A sua própria criação",
        text: "A professora descobre sobre a IA, mas em vez de proibir, propõe que todos usem a ferramenta para criar um projeto que ajude a comunidade local. Como você usa a IA?",
        options: [
            { 
                text: "Crio um app de doações", 
                response: "Excelente escolha! Usar a inteligência artificial para otimizar a distribuição de recursos e conectar quem tem com quem precisa é uma aplicação nobre." 
            },
            { 
                text: "Crio um tutor virtual local", 
                response: "Ideia brilhante! Um tutor focado nas necessidades específicas e na cultura da sua comunidade pode revolucionar o apoio escolar para quem não tem acesso." 
            }
        ]
    }
];

let currentStep = 0;
const cardElement = document.getElementById('story-card');

// Função para renderizar a pergunta atual
function renderQuestion() {
    if (currentStep >= storyData.length) {
        renderEndScreen();
        return;
    }

    const currentData = storyData[currentStep];
    
    cardElement.innerHTML = `
        <div class="fade-in">
            <h1 class="title">${currentData.title}</h1>
            <p class="description">${currentData.text}</p>
            <div class="buttons-container">
                <button class="btn" onclick="renderResponse(0)">${currentData.options[0].text}</button>
                <button class="btn" onclick="renderResponse(1)">${currentData.options[1].text}</button>
            </div>
        </div>
    `;
}

// Função para renderizar a resposta baseada na escolha do usuário
function renderResponse(optionIndex) {
    const currentData = storyData[currentStep];
    const chosenResponse = currentData.options[optionIndex].response;

    cardElement.innerHTML = `
        <div class="fade-in">
            <h1 class="title">Sua Escolha</h1>
            <p class="description">${chosenResponse}</p>
            <div class="buttons-container">
                <button class="btn btn-next" onclick="nextQuestion()">Ir para a próxima situação</button>
            </div>
        </div>
    `;
}

// Função para avançar para a próxima pergunta
function nextQuestion() {
    currentStep++;
    renderQuestion();
}

// Função para a tela final
function renderEndScreen() {
    cardElement.innerHTML = `
        <div class="fade-in">
            <h1 class="title">Fim da Experiência</h1>
            <p class="description">O futuro da Inteligência Artificial não é escrito pelas máquinas, mas sim pelas escolhas que nós, humanos, fazemos todos os dias sobre como utilizá-las.</p>
            <div class="buttons-container">
                <button class="btn btn-next" onclick="resetStory()">Jogar Novamente</button>
            </div>
        </div>
    `;
}

// Reinicia o fluxo
function resetStory() {
    currentStep = 0;
    renderQuestion();
}

// Inicia o quiz ao carregar a página
renderQuestion();
