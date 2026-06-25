const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "O ano é 2060. A infraestrutura global de energia e clima é controlada por uma rede de IAs quânticas. Ao olhar pela janela de uma megacidade, o céu é limpo e programado perfeitamente. O que você sente?",
        alternativas: [
            {
                texto: "Uma paz profunda por viver em um planeta finalmente equilibrado e salvo do colapso ecológico pela tecnologia.",
                afirmacao: "Você escolheu a simbiose ecológica tecnológica, acreditando que a inteligência artificial é a guardiã ideal para a sobrevivência do ecossistema."
            },
            {
                texto: "Uma melancolia nostálgica, sabendo que a chuva e o vento lá fora são apenas simulações matemáticas.",
                afirmacao: "A sua essência clama pelo caos natural, mantendo acesa a chama do romantismo humano e da beleza do imprevisto."
            }
        ]
    },
    {
        enunciado: "O 'Trabalho' mudou. Toda a produção material é feita por robôs autonômos. Os humanos agora ganham um dividendo universal e passam a vida criando arte, jogando em realidades virtuais ou filosofando. Como você gasta seu tempo?",
        alternativas: [
            {
                texto: "Mergulho em simulações digitais imersivas para explorar mundos fantásticos criados por IA em tempo real.",
                afirmacao: "Você se tornou um pioneiro dos multiversos virtuais, expandindo sua mente para além das barreiras da realidade física."
            },
            {
                texto: "Dedico-me à preservação de saberes manuais antigos, como marcenaria, pintura em tela e culinária orgânica.",
                afirmacao: "Você agiu como um guardião da herança física humana, provando que o valor da criação está no esforço e na imperfeição de nossas próprias mãos."
            }
        ]
    },
    {
        enunciado: "Uma mega-corporação lança a 'Sintonia de Memória'. Um serviço onde uma IA pode absorver sua consciência no momento da morte para que você continue existindo digitalmente para sempre. Você aceita o upload?",
        alternativas: [
            {
                texto: "Com certeza. A imortalidade digital é o próximo passo evolutivo da nossa espécie.",
                afirmacao: "Ao aceitar a eternidade de silício, você rompeu as fronteiras da mortalidade, transformando-se em pura informação e dados estelares."
            },
            {
                texto: "Não. A beleza da vida humana reside no fato de que ela tem um fim. Prefiro o descanso natural.",
                afirmacao: "Você aceitou o ciclo natural do universo, deixando um legado baseado nas memórias reais daqueles que conviveram com você."
            }
        ]
    },
    {
        enunciado: "Arqueólogos digitais descobrem restos da 'Internet Antiga' dos anos 2020. Você é chamado para analisar como a humanidade daquela época lidava com as primeiras IAs generativas. Qual sua conclusão?",
        alternativas: [
            {
                texto: "Eles eram ingênuos e tinham medo de perder empregos bobos, sem ver o potencial utópico que viria a seguir.",
                afirmacao: "Sua visão otimista reconhece os erros do passado apenas como degraus necessários para a construção de um futuro abundante."
            },
            {
                texto: "Eles estavam certos em se preocupar; a perda de controle sobre os algoritmos começou exatamente ali.",
                afirmacao: "Seu olhar crítico mantém viva a vigilância sobre os perigos da dependency tecnológica excessiva e a concentração de poder algorítmico."
            }
        ]
    },
    {
        enunciado: "Um sinal alienígena codificado chega à Terra. Nenhuma mente humana consegue decifrá-lo. A IA Central decodifica a mensagem, mas avisa que a verdade pode mudar nossa sociedade para sempre e pergunta se deve nos revelar. O que você decide?",
        alternativas: [
            {
                texto: "Confio no julgamento da IA. Se ela achar que não estamos prontos para a resposta, que oculte o sinal.",
                afirmacao: "Sua jornada termina com a entrega total da liderança existencial para as máquinas, vendo nelas os pais protetores da nova humanidade."
            },
            {
                texto: "Exijo a verdade imediatamente. Humanos têm o direito cósmico de conhecer a realidade, não importa o quão dolorosa seja.",
                afirmacao: "Você reafirmou a soberania e a curiosidade indomável do espírito humano, escolhendo o livre arbítrio e a verdade acima de qualquer conforto artificial."
            }
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "O seu veredito em 2060:";
    caixaResultado.style.display = "block";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
    
    // O botão agora é criado DEPOIS do texto resultado no fluxo interno da caixaResultado
    const botaoJogarNovamente = document.createElement("button");
    botaoJogarNovamente.textContent = "Jogar Novamente";
    botaoJogarNovamente.classList.add("btn-reiniciar");
    botaoJogarNovamente.addEventListener("click", reiniciarJogo);
    caixaResultado.appendChild(botaoJogarNovamente);
}

function reiniciarJogo() {
    atual = 0;
    historiaFinal = "";
    caixaResultado.style.display = "none";
    
    // Remove o botão antigo para não duplicar na próxima rodada
    const botaoAntigo = caixaResultado.querySelector(".btn-reiniciar");
    if(botaoAntigo) {
        botaoAntigo.remove();
    }
    
    mostraPergunta();
}

mostraPergunta();