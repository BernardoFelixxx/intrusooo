// A última palavra de cada grupo é a intrusa.
const faceis = [
  ["GATO PATO RATO SAPO VACA", "Só VACA não tem a letra O.", "Procure uma vogal comum a quatro palavras."],
  ["LIMA OSLO PARIS MADRI CHILE", "CHILE é um país. As outras são capitais."],
  ["ARARA RADAR OSSO OVO RIO", "Só RIO muda quando lida de trás para a frente.", "Leia nos dois sentidos."],
  ["MARTE VÊNUS TERRA SATURNO LUA", "A LUA é um satélite. Os demais são planetas."],
  ["CANTAR CORRER DORMIR PULAR FELIZ", "FELIZ é um adjetivo. As outras são verbos no infinitivo.", "Compare as classes gramaticais."],
  ["BANANA CABANA BATATA SALADA JANELA", "Só JANELA tem uma vogal diferente de A.", "Observe as vogais."],
  ["VIOLÃO HARPA VIOLINO CÍTARA FLAUTA", "A FLAUTA é de sopro. Os demais instrumentos são de cordas."],
  ["CHUVA NINHO MALHA FOLHA PRATO", "Só PRATO não contém um dígrafo com H (CH, NH ou LH).", "Observe a letra H."],
  ["ABRIL JUNHO SETEMBRO NOVEMBRO AGOSTO", "AGOSTO tem 31 dias. Os demais meses têm 30."],
  ["AMOR ROMA MORA RAMO MARÉ", "Só MARÉ não pode ser formada com as letras de AMOR.", "Compare as letras, sem considerar a ordem."],
  ["AZUL VERDE ROXO PRETO VINTE", "VINTE é um número. As demais são cores."],
  ["TUBARÃO SARDINHA ATUM SALMÃO BALEIA", "A BALEIA é um mamífero. Os demais são peixes."],
  ["CUBA JAPÃO ISLÂNDIA MADAGASCAR PORTUGAL", "Só PORTUGAL tem território na Europa continental. Os demais são países insulares."],
  ["CANETA CAMISA CADERNO CADEIRA COPO", "Só COPO não começa com CA.", "Compare o início das palavras."],
  ["SETE NOVE ONZE TREZE OITO", "OITO é o único número par."],
  ["PÃO LEÃO BALÃO CHÃO MEL", "Só MEL não termina em ÃO.", "Compare o fim das palavras."],
  ["PERA CAJU KIWI FIGO MANGA", "MANGA tem cinco letras. As outras têm quatro.", "Conte as letras."],
  ["ABELHA FORMIGA MOSCA GRILO ARANHA", "A ARANHA tem oito patas. Os insetos têm seis."],
  ["CAFÉ CHÁ SUCO ÁGUA GARFO", "GARFO é um talher. Os demais são bebidas."],
  ["BRASIL BOLÍVIA ARGENTINA PERU EGITO", "O EGITO fica fora da América do Sul."],
  ["TORRE BISPO PEÃO RAINHA DADO", "DADO é o único que não é uma peça de xadrez."],
  ["DENTE DEDO NARIZ OLHO MEIA", "MEIA é uma peça de roupa. As demais são partes do corpo."],
  ["BARRO MASSA CARRO OSSADA MESA", "Só MESA não tem letras iguais lado a lado.", "Procure letras iguais lado a lado."],
  ["METRO QUILÔMETRO CENTÍMETRO MILÍMETRO LITRO", "LITRO mede volume. As demais unidades medem comprimento."],
  ["ROSA TULIPA MARGARIDA ORQUÍDEA SAMAMBAIA", "A SAMAMBAIA não produz flores. As outras plantas florescem."],
  ["CARVALHO PINHEIRO IPÊ EUCALIPTO ALFACE", "Só ALFACE não é uma árvore."],
  ["CENOURA BETERRABA RABANETE MANDIOCA ESPINAFRE", "Do ESPINAFRE comemos as folhas. As demais são raízes."],
  ["MANJERICÃO SALSA ORÉGANO COENTRO AÇÚCAR", "Só AÇÚCAR não é uma erva aromática."],
  ["ARROZ TRIGO AVEIA MILHO LENTILHA", "LENTILHA é uma leguminosa. Os demais são cereais."],
  ["BRIE GOUDA PROVOLONE PARMESÃO IOGURTE", "Só IOGURTE não é um queijo."],
  ["PUDIM QUINDIM BRIGADEIRO PAÇOCA COXINHA", "COXINHA é um salgado. Os outros são doces."],
  ["ESPAGUETE TALHARIM PENNE RAVIÓLI RISOTO", "RISOTO é feito com arroz. Os demais são massas."],
  ["LARANJA LIMÃO TANGERINA TORANJA MORANGO", "Só MORANGO não é uma fruta cítrica."],
  ["PANELA FRIGIDEIRA CAÇAROLA CHALEIRA TRAVESSEIRO", "Só TRAVESSEIRO não é um utensílio de cozinha."],
  ["COLHER FACA CONCHA ESPÁTULA GUARDANAPO", "Só GUARDANAPO não é um utensílio para manipular alimentos."],
  ["SOFÁ POLTRONA BANCO BANQUETA ESTANTE", "Só ESTANTE não é um móvel feito para sentar."],
  ["LENÇOL EDREDOM FRONHA COBERTOR TAPETE", "Só TAPETE não é roupa de cama."],
  ["BOTA TÊNIS SANDÁLIA SAPATO LUVA", "Só LUVA é usada nas mãos. Os demais são calçados."],
  ["BOINA BONÉ CHAPÉU GORRO CINTO", "Só CINTO não é usado na cabeça."],
  ["ANEL COLAR BRINCO PULSEIRA CASACO", "Só CASACO é uma peça de roupa. Os outros são adornos."],
  ["ALGODÃO LINHO SEDA LÃ NYLON", "NYLON é uma fibra sintética. As demais são naturais."],
  ["LINCE TIGRE ONÇA LEOPARDO LOBO", "LOBO é um canídeo. Os demais são felinos."],
  ["CAVALO ZEBRA BURRO PÔNEI GIRAFA", "Só GIRAFA não pertence à família dos equídeos."],
  ["PAPAGAIO TUCANO CANÁRIO CORUJA MORCEGO", "MORCEGO é um mamífero. Os demais são aves."],
  ["COBRA LAGARTO JACARÉ TARTARUGA RÃ", "RÃ é um anfíbio. Os demais são répteis."],
  ["POLVO LULA OSTRA MEXILHÃO CAMARÃO", "CAMARÃO é um crustáceo. Os demais são moluscos."],
  ["CANGURU COALA GAMBÁ VOMBATE PANDA", "Só PANDA não é um marsupial."],
  ["CASUAR EMA AVESTRUZ PINGUIM ÁGUIA", "Só ÁGUIA consegue voar.", "Compare como as aves se deslocam."],
  ["BATUTA PARTITURA MAESTRO ORQUESTRA ESTÁDIO", "Só ESTÁDIO não é um termo específico da regência musical."],
  ["TAMBOR PANDEIRO SURDO TRIÂNGULO CLARINETE", "CLARINETE é de sopro. Os demais são de percussão."],
  ["SAMBA FREVO FORRÓ MARACATU TANGO", "TANGO nasceu na região do Rio da Prata. Os outros ritmos são brasileiros."],
  ["FUTEBOL VÔLEI BASQUETE HANDEBOL NATAÇÃO", "Só NATAÇÃO não usa bola."],
  ["JUDÔ CARATÊ BOXE ESGRIMA CICLISMO", "Só CICLISMO não é um esporte de combate."],
  ["GOL PÊNALTI ESCANTEIO IMPEDIMENTO XEQUE", "XEQUE vem do xadrez. Os demais são termos do futebol."],
  ["COPAS OUROS ESPADAS PAUS CURINGA", "CURINGA é uma carta. Os demais são naipes."],
  ["DOMINÓ DAMAS GAMÃO LUDO CINEMA", "Só CINEMA não é um jogo de mesa."],
  ["JANEIRO MARÇO MAIO JULHO DOMINGO", "DOMINGO é um dia da semana. Os demais são meses."],
  ["PRIMAVERA VERÃO OUTONO INVERNO FERIADO", "Só FERIADO não é uma estação do ano."],
  ["HORA MINUTO SEGUNDO DÉCADA HECTARE", "HECTARE mede área. Os demais medem tempo."],
  ["NORTE SUL LESTE OESTE CENTRO", "Só CENTRO não é um ponto cardeal."],
  ["ÁSIA ÁFRICA EUROPA OCEANIA CANADÁ", "CANADÁ é um país. Os demais são continentes."],
  ["PACÍFICO ATLÂNTICO ÍNDICO ÁRTICO NILO", "NILO é um rio. Os demais dão nome a oceanos."],
  ["BAHIA CEARÁ GOIÁS PARANÁ RECIFE", "RECIFE é uma cidade. Os demais são estados brasileiros."],
  ["MANAUS BELÉM PALMAS MACAPÁ CURITIBA", "CURITIBA fica no Sul. As demais capitais ficam no Norte do Brasil."],
  ["ITÁLIA FRANÇA ESPANHA GRÉCIA MÉXICO", "Só MÉXICO fica na América. Os outros países ficam na Europa."],
  ["CHINA ÍNDIA NEPAL VIETNÃ ANGOLA", "ANGOLA fica na África. Os demais países ficam na Ásia."],
  ["DÓLAR EURO REAL IENE QUILO", "Só QUILO não é uma moeda."],
  ["PERNAMBUCO SERGIPE ALAGOAS MARANHA ACRE", "ACRE fica no Norte. Os demais estados ficam no Nordeste."],
  ["ASTEROIDE COMETA ESTRELA PLANETA NUVEM", "Só NUVEM, no céu terrestre, não é um corpo celeste."],
  ["JÚPITER URANO NETUNO MERCÚRIO PLUTÃO", "PLUTÃO é um planeta anão. Os outros são planetas."],
  ["GRANIZO NEVE GAROA TEMPESTADE TERREMOTO", "Só TERREMOTO é um fenômeno sísmico. Os demais são meteorológicos."],
  ["FERRO COBRE PRATA OURO MADEIRA", "Só MADEIRA não é um metal."],
  ["OXIGÊNIO HÉLIO CARBONO HIDROGÊNIO SAL", "Só SAL não é um elemento químico."],
  ["RUBI SAFIRA ESMERALDA DIAMANTE TIJOLO", "Só TIJOLO não é uma pedra preciosa."],
  ["CÍRCULO QUADRADO RETÂNGULO LOSANGO ESFERA", "ESFERA é tridimensional. As outras figuras são planas."],
  ["CUBO CONE CILINDRO PIRÂMIDE LINHA", "Só LINHA não é um sólido geométrico."],
  ["DEZENOVE TRÊS CINCO DEZESSETE QUINZE", "Só QUINZE não é um número primo.", "Pense nos divisores dos números."],
  ["SOMA SUBTRAÇÃO DIVISÃO MULTIPLICAÇÃO FRAÇÃO", "Só FRAÇÃO não é uma das quatro operações básicas."],
  ["VÍRGULA PONTO TRAVESSÃO ASPAS ACENTO", "Só ACENTO não é um sinal de pontuação."],
  ["EU TU NÓS ELES MAS", "MAS é uma conjunção. Os outros são pronomes pessoais.", "Compare as classes gramaticais."],
  ["ONTEM HOJE AMANHÃ AGORA LONGE", "LONGE indica lugar. Os outros indicam tempo."],
  ["INGLÊS ALEMÃO ITALIANO FRANCÊS LISBOA", "LISBOA é uma cidade. Os demais dão nome a idiomas."],
  ["CONTO ROMANCE FÁBULA CRÔNICA DICIONÁRIO", "Só DICIONÁRIO é uma obra de consulta. Os demais são gêneros literários."],
  ["PINCEL TELA TINTA CAVALETE APITO", "Só APITO não é um material típico de pintura."],
  ["LÁPIS BORRACHA RÉGUA APONTADOR TRAVESSA", "Só TRAVESSA não é um material escolar típico."],
  ["MOUSE TECLADO MONITOR IMPRESSORA GELADEIRA", "Só GELADEIRA não é um periférico de computador."],
  ["ENTER SHIFT TAB ESC WIFI", "Só WIFI não dá nome a uma tecla padrão."],
  ["MARTELO SERROTE ALICATE FURADEIRA XÍCARA", "Só XÍCARA não é uma ferramenta de oficina."],
  ["SABONETE XAMPU DENTIFRÍCIO DESODORANTE CIMENTO", "Só CIMENTO não é um produto de higiene pessoal."],
  ["ÔNIBUS VAN MOTO CAMINHÃO BARCO", "BARCO é aquático. Os demais são veículos rodoviários."],
  ["CANOA JANGADA VELEIRO LANCHA TREM", "Só TREM não é uma embarcação."],
  ["AVIÃO HELICÓPTERO PLANADOR DIRIGÍVEL BICICLETA", "Só BICICLETA não é uma aeronave."],
  ["FAROL VOLANTE PNEU PARA-BRISA FOICE", "Só FOICE não é um componente de automóvel."],
  ["MÉDICO DENTISTA ENFERMEIRO PEDIATRA ARQUITETO", "Só ARQUITETO não é um profissional da saúde."],
  ["PADARIA FARMÁCIA LIVRARIA AÇOUGUE VULCÃO", "Só VULCÃO não é um estabelecimento comercial."],
  ["PULMÃO CORAÇÃO RIM FÍGADO COTOVELO", "COTOVELO é uma articulação. Os demais são órgãos internos."],
  ["VISÃO AUDIÇÃO OLFATO PALADAR MEMÓRIA", "Só MEMÓRIA não é um dos cinco sentidos tradicionais."],
  ["POLEGAR INDICADOR MÉDIO MÍNIMO PULSO", "Só PULSO não dá nome a um dedo da mão."],
  ["PAI MÃE FILHO AVÓ VIZINHO", "Só VIZINHO não indica parentesco."],
  ["LATIR MIAR RELINCHAR MUGIR COSTURAR", "Só COSTURAR não descreve um som de animal."]
]
const porId = id => document.getElementById(id)
const dialogo = document.querySelector("dialog")
const acao = porId("action")
const opcoes = porId("choices")
const mensagem = porId("message")

let dataAtual, jogo, selecionada
let ultimoDia = hoje()
const historico = new Map()
let diarioAtual
const novoDiario = {etapas: 4, limite: 4, gerar: desafioDoDia}
const legado = {etapas: 3, limite: 5, gerar: desafioOriginal}
function formato(rodadas = diarioAtual) {
  return rodadas[0].legado ? legado : novoDiario
}

function saldo(rodadas = diarioAtual) {
  return formato(rodadas).limite - rodadas.reduce((erros, rodada) =>
    erros + rodada.palpites.length - Number(venceu(rodada)), 0)
}

function encerrado() {
  return saldo() === 0 || (diarioAtual.length === formato().etapas && venceu(jogo))
}

function salvar() {
  const registro = JSON.stringify({versao: formato() === legado ? 1 : 2, rodadas: diarioAtual.map(r => r.palpites)})
  historico.set(dataAtual, registro)
  try {
    localStorage.setItem("intrus." + dataAtual, registro)
  } catch {}
}

const horaBrasilia = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo", timeStyle: "medium", hourCycle: "h23"
})

function contagem() {
  if (!dataAtual || !encerrado()) return
  const [h, m, s] = horaBrasilia.format(new Date()).split(":").map(Number)
  const segundos = 86400 - (h * 3600 + m * 60 + s)
  const tempo = [Math.floor(segundos / 3600), Math.floor(segundos / 60) % 60, segundos % 60]
  porId("notice").textContent = "Próximo diário em " + tempo.map(n => String(n).padStart(2, "0")).join(":")
}

function resultadoDiario() {
  const {etapas, limite} = formato()
  const linhas = diarioAtual.map(r => r.palpites.map(p => p === r.intrusa ? "🟩" : "🟥").join(""))
  while (linhas.length < etapas) linhas.push("⬜")
  return ["intrus.ooo · " + dataAtual.split("-").reverse().join("/"),
    diarioAtual.filter(venceu).length + "/" + etapas + " · ♥ " + saldo() + "/" + limite, ...linhas].join("\n")
}

function textoCompartilhado(endereco) {
  const url = new URL(endereco)
  const publico = ["https:", "http:"].includes(url.protocol) &&
    !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
  return "👀 " + resultadoDiario() + "\n\nVocê consegue descobrir a intrusa?" +
    (publico ? "\n" + url.origin + url.pathname : "")
}

async function compartilhar() {
  const texto = textoCompartilhado(location.href)
  const partida = jogo
  try {
    if (navigator.share) {
      await navigator.share({text: texto})
      return
    }
  } catch (erro) {
    if (erro.name === "AbortError") return
  }
  try {
    await navigator.clipboard.writeText(texto)
    if (partida === jogo) mostrar("Resultado copiado", texto)
  } catch {
    if (partida === jogo) mostrar("Selecione e copie", texto)
  }
}
const total = 10
let sorteados = []
let aleatorio
let ordem = []

function embaralhar(lista, sorteio = Math.random) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(sorteio() * (i + 1))
    ;[lista[i], lista[j]] = [lista[j], lista[i]]
  }
  return lista
}

function venceu(partida) {
  return partida.palpites.includes(partida.intrusa)
}

function terminou(partida) {
  return venceu(partida) || partida.palpites.length >= 3
}

function recuperarRodadas(data) {
  const rodadas = []
  let salvos
  try {
    salvos = JSON.parse(historico.get(data) ?? localStorage.getItem("intrus." + data))
  } catch {}
  const registros = Array.isArray(salvos) ? [salvos] : salvos?.rodadas
  const modelo = registros?.length && salvos.versao !== 2 ? legado : novoDiario
  for (let i = 0; i < modelo.etapas; i++) {
    const jogo = modelo.gerar(data, i)
    jogo.legado = modelo === legado
    rodadas.push(jogo)
    if (!Array.isArray(registros?.[i])) break
    for (const palavra of registros[i]) {
      if (venceu(jogo) || !saldo(rodadas)) break
      if (jogo.palavras.includes(palavra) && !jogo.palpites.includes(palavra)) jogo.palpites.push(palavra)
    }
    if (!venceu(jogo) || !registros[i + 1]) break
  }
  return rodadas
}

function abrirDiario(data) {
  dataAtual = data
  diarioAtual = recuperarRodadas(data)
  jogo = diarioAtual.at(-1)
  exibir()
}

function resultadosDiarios(errosPorVitoria) {
  const datas = new Set(historico.keys())
  try {
    for (const chave of Object.keys(localStorage)) {
      if (/^intrus\.\d{4}-\d{2}-\d{2}$/.test(chave)) datas.add(chave.slice(7))
    }
  } catch {}
  const resultados = new Map()
  const atual = hoje()
  for (const data of datas) {
    if (data < "2024-01-01" || data > atual || !Number.isFinite(Date.parse(data))) continue
    const rodadas = recuperarRodadas(data)
    if (rodadas.filter(venceu).length === formato(rodadas).etapas) {
      resultados.set(data, "Vitória")
      errosPorVitoria?.push(formato(rodadas).limite - saldo(rodadas))
    } else if (!saldo(rodadas)) resultados.set(data, "Derrota")
  }
  return resultados
}

function sequenciaAtual(resultados) {
  const dia = new Date(hoje())
  if (!resultados.has(hoje())) dia.setUTCDate(dia.getUTCDate() - 1)
  let sequencia = 0
  while (resultados.get(dia.toISOString().slice(0, 10)) === "Vitória") {
    sequencia++
    dia.setUTCDate(dia.getUTCDate() - 1)
  }
  return sequencia
}

function maiorSequencia(resultados) {
  let anterior, seguidas = 0, recorde = 0
  for (const data of [...resultados.keys()].sort()) {
    if (resultados.get(data) !== "Vitória") continue
    const dia = Date.parse(data) / 86400000
    seguidas = dia === anterior + 1 ? seguidas + 1 : 1
    recorde = Math.max(recorde, seguidas)
    anterior = dia
  }
  return recorde
}

function estatisticasDiarias() {
  const erros = []
  const resultados = resultadosDiarios(erros)
  const jogos = resultados.size
  const vitorias = erros.length
  const recorde = maiorSequencia(resultados)
  const melhor = Math.min(...erros)
  const taxa = jogos ? Math.round(100 * vitorias / jogos) : 0
  const sequencia = sequenciaAtual(resultados)
  return [
    "Jogos concluídos · " + jogos,
    "Vitórias · " + taxa + "% (" + vitorias + " de " + jogos + ")",
    "Sequência atual · " + sequencia + (sequencia === 1 ? " dia" : " dias"),
    "Maior sequência · " + recorde + (recorde === 1 ? " dia" : " dias"),
    "Vitórias sem erros · " + erros.filter(n => n === 0).length,
    "Melhor vitória · " + (vitorias ? melhor + (melhor === 1 ? " erro" : " erros") : "—"),
    "Dias anteriores concluídos · " + (jogos - Number(resultados.has(hoje())))
  ].join("\n")
}

function novaPartida() {
  const anteriores = new Set(sorteados.map(rodada => rodada.regra))
  const disponiveis = faceis.filter(([, regra]) => !anteriores.has(regra))
  ordem = embaralhar(disponiveis).slice(0, total)
  sorteados = []
  sortear()
}

function sortear() {
  const [lista, regra, pista] = ordem.pop()
  const palavras = lista.split(" ")
  aleatorio = {pista, intrusa: palavras.at(-1), palavras: embaralhar(palavras), regra, palpites: []}
  sorteados.push(aleatorio)
  abrirAleatorio()
}

function abrirAleatorio() {
  if (!aleatorio) return novaPartida()
  dataAtual = null
  jogo = aleatorio
  exibir()
}

function exibir() {
  const diario = Boolean(dataAtual)
  porId("daily").ariaPressed = String(diario)
  porId("random").ariaPressed = String(!diario)
  porId("calendar").hidden = !diario
  porId("round").hidden = diario
  porId("notice").hidden = !diario
  if (diario) {
    porId("date").textContent = (dataAtual === hoje() ? "Hoje · " : "Diário · ") + dataAtual.split("-").reverse().join("/")
  } else {
    porId("round").textContent = "RODADA " + sorteados.length + " / " + total
  }
  opcoes.replaceChildren()
  selecionada = null
  jogo.palavras.forEach((palavra, i) => {
    const botao = document.createElement("button")
    botao.className = "word"
    botao.style.setProperty("--delay", (i * 38) + "ms")
    botao.ariaPressed = "false"
    botao.innerHTML = '<small>' + (i + 1) + '</small>' + palavra + '<b></b>'
    botao.onclick = () => {
      tocar(440 + i * 40)
      if (selecionada) {
        selecionada.classList.remove("selected")
        selecionada.ariaPressed = "false"
      }
      selecionada = botao
      botao.classList.add("selected")
      botao.ariaPressed = "true"
      mensagem.textContent = ""
      acao.disabled = false
    }
    opcoes.append(botao)
  })
  atualizar()
}

function mostrarResumo(finalizado) {
  const resumo = porId("summary")
  resumo.hidden = !finalizado
  opcoes.hidden = Boolean(finalizado)
  porId("playRandom").hidden = !finalizado
  if (!finalizado) return
  const score = porId("score")
  const streak = porId("streak")
  const dias = sequenciaAtual(resultadosDiarios())
  score.textContent = diarioAtual.filter(venceu).length + "/" + formato().etapas + " acertos"
  streak.textContent = "Sequência atual · " + dias + (dias === 1 ? " dia" : " dias")
  resumo.replaceChildren()
  resumo.append(score)
  resultadoDiario().split("\n").slice(2).forEach((marcas, i) => {
    const linha = document.createElement("div")
    linha.className = "summaryRow"
    linha.textContent = (i + 1) + "ª rodada"
    const tentativas = document.createElement("span")
    tentativas.textContent = marcas
    tentativas.ariaLabel = Array.from(marcas, m => m === "🟩" ? "acerto" : m === "🟥" ? "erro" : "não jogada").join(", ")
    linha.append(tentativas)
    resumo.append(linha)
  })
  resumo.append(streak)
}

function atualizar() {
  const ganhou = venceu(jogo)
  const fim = dataAtual ? ganhou || !saldo() : terminou(jogo)
  const finalDiario = dataAtual && encerrado()
  mostrarResumo(finalDiario)
  const titulo = document.querySelector("main h2")
  titulo.textContent = finalDiario ? (ganhou ? "Diário concluído!" : "Fim de jogo") : "Qual é a intrusa?"
  if (dataAtual) {
    porId("notice").textContent = "Rodada " + diarioAtual.length + "/" + formato().etapas + " · Mesmas palavras até 00h de Brasília."
    if (finalDiario) contagem()
  }
  titulo.nextElementSibling.textContent = finalDiario
    ? "Use o calendário para jogar outros dias."
    : dataAtual ? (formato() === legado ? "" : dificuldades[diarioAtual.length - 1] + " · ") + "Ignore os acentos."
    : jogo.pista || "Compare os significados das palavras."
  const trilha = porId("track")
  trilha.hidden = Boolean(dataAtual)
  if (!dataAtual) {
    trilha.replaceChildren()
    for (let i = 0; i < total; i++) {
      const etapa = document.createElement("span")
      const rodada = sorteados[i]
      if (rodada) etapa.className = terminou(rodada) ? (venceu(rodada) ? "win" : "loss") : "current"
      trilha.append(etapa)
    }
  }
  const maximo = dataAtual ? formato().limite : 3
  const vidas = dataAtual ? saldo() : 3 - jogo.palpites.length + Number(ganhou)
  porId("hearts").innerHTML = "♥".repeat(vidas) + '<span class="lost">' + "♥".repeat(maximo - vidas) + "</span>"
  porId("hearts").ariaLabel = vidas + " de " + maximo + " vidas restantes"
  jogo.palavras.forEach((palavra, i) => {
    const botao = opcoes.children[i]
    const certa = fim && palavra === jogo.intrusa
    const errada = !certa && jogo.palpites.includes(palavra)
    botao.disabled = fim || errada
    botao.classList.toggle("correct", certa)
    botao.classList.toggle("wrong", errada)
    botao.lastElementChild.textContent = certa ? "✓" : errada ? "×" : ""
  })
  mensagem.className = ganhou ? "success" : "error"
  acao.disabled = !fim
  if (fim) {
    mensagem.textContent = (ganhou ? "Acertou! " : "Fim das tentativas. ") + jogo.regra
    const ultima = !dataAtual && sorteados.length === total
    if (ultima) mensagem.textContent += " Placar final: " + sorteados.filter(venceu).length + "/" + total + "."
    acao.textContent = finalDiario ? "Compartilhar resultado" : ultima ? "Nova partida" : "Próxima rodada"
    acao.onclick = () => {
      tocar(440, 659)
      if (virada()) return
      if (finalDiario) compartilhar()
      else if (dataAtual) {
        jogo = formato().gerar(dataAtual, diarioAtual.length)
        diarioAtual.push(jogo)
        salvar()
        exibir()
      }
      else if (ultima) novaPartida()
      else sortear()
    }
  } else {
    mensagem.textContent = jogo.palpites.length ? (vidas === 1 ? "Última vida!" : "Essa segue a regra. Restam " + vidas + " vidas.") : ""
    acao.textContent = "Confirmar"
    acao.onclick = confirmar
  }
}

function confirmar() {
  if (virada() || !selecionada) return
  jogo.palpites.push(jogo.palavras[Array.from(opcoes.children).indexOf(selecionada)])
  selecionada.classList.remove("selected")
  selecionada.ariaPressed = "false"
  selecionada = null
  if (dataAtual) salvar()
  if (venceu(jogo)) tocar(523, 659, 784)
  else tocar(330, 220)
  atualizar()
}

function virada() {
  const novaData = hoje()
  if (novaData === ultimoDia) return false
  const renovar = dataAtual === ultimoDia
  ultimoDia = novaData
  if (renovar) {
    porId("picker").close()
    dialogo.close()
    abrirDiario(novaData)
  }
  return renovar
}

function mostrar(titulo, texto) {
  porId("title").textContent = titulo
  porId("details").textContent = texto
  dialogo.showModal()
}
porId("brand").onclick = () => {
  tocar(520)
  porId("about").showModal()
}
porId("stats").onclick = () => {
  const partidas = sorteados.filter(terminou)
  mostrar("Estatísticas", dataAtual
    ? estatisticasDiarias() + "\n\n" + resultadoDiario() + "\n" + (encerrado() ? "Encerrado" : "Em andamento")
    : "Partida aleatória\nRodadas concluídas · " + partidas.length + " de " + total + "\nAcertos · " + partidas.filter(venceu).length)
}
porId("help").onclick = () => mostrar("Como jogar",
  "Escolha a palavra que foge à regra e confirme. Use as teclas de 1 a 5 e Enter.\n\nDiário · São quatro vidas para quatro rodadas de dificuldade crescente. Partidas antigas mantêm cinco vidas e três rodadas. Cada erro custa uma vida. Ao perder todas, a partida daquela data termina. Novo diário à meia-noite de Brasília. Observe os padrões de letras, ignorando acentos. Use o calendário para jogar outros dias.\n\nAleatório · Dez rodadas com três tentativas por rodada. Siga a pista de cada rodada. A próxima partida traz outro conjunto de desafios.")
porId("daily").onclick = () => {
  tocar(520)
  abrirDiario(hoje())
}
porId("random").onclick = () => {
  tocar(520)
  abrirAleatorio()
}
document.addEventListener("keydown", evento => {
  if (document.querySelector("dialog[open]") || evento.repeat || evento.ctrlKey || evento.altKey || evento.metaKey) return
  if (opcoes.hidden) return
  if (/^[1-5]$/.test(evento.key)) {
    const botao = opcoes.children[Number(evento.key) - 1]
    if (!botao.disabled) {
      botao.click()
      acao.focus()
    }
  }
})
porId("playRandom").onclick = porId("random").onclick
configurarCalendario()
abrirDiario(ultimoDia)
const tutorial = porId("tutorial")
let primeiraVisita = true
try { primeiraVisita = !localStorage.getItem("intrus.tutorial") } catch {}
tutorial.onclose = () => {
  try { localStorage.setItem("intrus.tutorial", "1") } catch {}
}
if (primeiraVisita) tutorial.showModal()
setInterval(() => {
  virada()
  contagem()
}, 1000)
document.addEventListener("visibilitychange", virada)
window.addEventListener("storage", evento => {
  if (!evento.key) historico.clear()
  else if (evento.key.startsWith("intrus.")) historico.delete(evento.key.slice(7))
  if (dataAtual && (!evento.key || evento.key === "intrus." + dataAtual)) abrirDiario(dataAtual)
})





