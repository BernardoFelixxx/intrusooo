const relogio = new Intl.DateTimeFormat("sv-SE", {timeZone:"America/Sao_Paulo"})
const hoje = () => relogio.format(new Date())
const vocabulario = `ABACAXI ABELHEIRO ABÓBORA ACADEMIA ACIDENTE ALFABETO AMIZADE AMARELO
ANALISTA ANDORINHA APARELHO ARQUIVO ARVOREDO AVENTURA AZULEJO BAILARINA BANDEIRA
BARULHO BIBLIOTECA BICICLETA BORBOLETA BRINQUEDO CABELO CABIDE CADEIRA CAMINHO
CAMISETA CANTORIA CARAMELO CARINHO CARTEIRA CAVALO CENOURA CHOCOLATE CHUVEIRO
CIDADE CINEMA COBERTOR COELHO COMETA COMPASSO CONCHA CORAGEM CORRIDA CRISTAL
DESENHO DINHEIRO DOMINGO ELEFANTE ESCADA ESCOLA ESPELHO ESTRELA FAMILIAR FARINHA
FERRADURA FLORESTA FOGUEIRA FORMIGA FRONTEIRA GALINHA GAVETA GIRASSOL GOLFINHO
HISTÓRIA HORIZONTE IGREJA INVERNO JANELA JARDIM LARANJA LEITURA LIMOEIRO LIVRARIA
MADEIRA MARINHEIRO MARTELO MELANCIA MENINA MISTÉRIO MOCHILA MONTANHA MORANGO
NATUREZA NEBLINA NOTÍCIA OCEANO OFICINA OLIVEIRA ORQUESTRA PAISAGEM PALAVRA
PANELA PAPAGAIO PASSAGEM PEDREIRO PESCADOR PIPOCA PLANETA POESIA PORTA PRESENTE
PRIMAVERA PRINCESA QUEIJO RAPOSA RELÓGIO REVISTA RIQUEZA SABONETE SAPATO SEGREDO
SEMENTE SERPENTE SILÊNCIO SORRISO TESOURA TOMATE TRABALHO UNIVERSO VIAGEM VIOLETA`.split(/\s+/)

const vogais = p => p.replace(/[^AEIOU]/g, "")
const distintas = p => new Set(p).size
const regras = [
  ["têm exatamente três vogais diferentes", p => distintas(vogais(p)) === 3],
  ["começam e terminam com a mesma letra", p => p[0] === p.at(-1)],
  ["têm duas consoantes consecutivas", p => /[^AEIOU]{2}/.test(p)],
  ["têm exatamente uma letra repetida duas vezes e as demais únicas", p => p.length - distintas(p) === 1],
  ["têm duas vogais consecutivas", p => /[AEIOU]{2}/.test(p)],
  ["têm uma letra que aparece pelo menos três vezes", p => /(.).*\1.*\1/.test(p)],
  ["têm tantas vogais quanto consoantes", p => vogais(p).length * 2 === p.length],
  ["têm a mesma primeira e última vogal", p => vogais(p)[0] === vogais(p).at(-1)],
  ["têm sete letras diferentes entre si, sem repetição", p => p.length === 7 && distintas(p) === 7],
  ["alternam vogais e consoantes do início ao fim", p => !/[AEIOU]{2}|[^AEIOU]{2}/.test(p)],
  ["têm uma letra repetida com outra no meio", p => /(.).\1/.test(p)],
  ["têm exatamente quatro vogais, contando repetições", p => vogais(p).length === 4],
  ["têm mais vogais que consoantes", p => vogais(p).length * 2 > p.length],
  ["têm exatamente duas vogais diferentes", p => distintas(vogais(p)) === 2]
]

function desafioOriginal(data, indice = 0) {
  const dia = Date.parse(data) / 86400000
  let semente = dia + indice * 7919
  function sorteio() {
    semente = (Math.imul(semente, 1664525) + 1013904223) >>> 0
    return semente / 4294967296
  }
  const [descricao, aceita] = regras[(dia + indice * 5) % regras.length]
  const grupo = [], fora = []
  for (const palavra of vocabulario) {
    const simples = palavra.normalize("NFD").replace(/\p{M}/gu, "")
    const destino = aceita(simples) ? grupo : fora
    destino.push(palavra)
  }
  const intrusa = embaralhar(fora, sorteio)[0]
  const palavras = embaralhar(grupo, sorteio).slice(0, 4)
  palavras.push(intrusa)
  return {
    palavras: embaralhar(palavras, sorteio),
    intrusa,
    regra: "Só " + intrusa + " foge à regra. As demais " + descricao + ".",
    palpites: []
  }
}

function configurarCalendario() {
  const janela = porId("picker")
  const mes = porId("month")
  const ano = porId("year")
  const dias = porId("days")
  for (let i = 0; i < 12; i++) {
    const nome = new Date(2024, i, 1).toLocaleString("pt-BR", {month:"long"})
    mes.add(new Option(nome, String(i + 1).padStart(2, "0")))
  }
  function escolher(data) {
    janela.close()
    abrirDiario(data)
  }
  function desenhar() {
    const resultados = resultadosDiarios()
    dias.replaceChildren()
    for (const letra of "DSTQQSS") {
      const rotulo = document.createElement("span")
      rotulo.textContent = letra
      dias.append(rotulo)
    }
    const inicio = ano.value + "-" + mes.value + "-"
    const total = new Date(+ano.value, +mes.value, 0).getDate()
    for (let i = 1; i <= total; i++) {
      const data = inicio + String(i).padStart(2, "0")
      const botao = document.createElement("button")
      if (i === 1) botao.style.gridColumnStart = new Date(data).getUTCDay() + 1
      if (data === dataAtual) botao.setAttribute("aria-current", "date")
      botao.textContent = i
      botao.disabled = data > hoje()
      const resultado = resultados.get(data)
      if (resultado) {
        botao.dataset.resultado = resultado
        botao.title = resultado
        botao.setAttribute("aria-label", i + " · " + resultado)
      }
      botao.onclick = () => escolher(data)
      dias.append(botao)
    }
  }
  ano.onchange = mes.onchange = desenhar
  porId("calendar").onclick = () => {
    tocar(520)
    ano.replaceChildren()
    for (let i = Number(hoje().slice(0,4)); i >= 2024; i--) ano.add(new Option(i, i))
    ano.value = dataAtual.slice(0,4)
    mes.value = dataAtual.slice(5,7)
    desenhar()
    janela.showModal()
  }
  porId("today").onclick = () => escolher(hoje())
  porId("dismiss").onclick = () => janela.close()
}

