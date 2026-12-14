const palavrasNovas = `
ABACATE ABACATEIRO ABELHA ABRIGO ABSURDO AÇÚCAR AEROPORTO AFETO AGULHA ALARME ALFACE ALGODÃO
ALICATE ALMOFADA ALMOÇO ALUNO AMENDOIM ANIMAL ANOTAÇÃO ANTENA APITO ARANHA AREIA ARMÁRIO
ARROZ ÁRVORE ASSUNTO ATLETA AVIÃO AZEITE BACIA BALA BALANÇA BALÃO BANANA BANCO BANHEIRO
BARATA BARCO BARRIGA BATATA BEIJO BISCOITO BOLA BOLHA BOLO BOSQUE BOTÃO BRAÇO BRASIL
BRISA BROTO BUZINA CACHORRO CAFÉ CAIXA CALÇADA CAMA CÂMERA CAMPO CANETA CANÇÃO CANTO
CAPACETE CAPIM CARACOL CARRO CARTA CASA CASTELO CEBOLA CELULAR CERTEZA CHAVE CHUVA
CÍRCULO COCO COLHER COMIDA COPO CORAÇÃO CORDA COROA CORUJA COSTURA COZINHA CRIANÇA
CUIDADO DADO DANÇA DEDO DENTE DIAMANTE DISCO DOCE DOUTOR DRAGÃO DUENDE EDUCAÇÃO
ENERGIA ESCOVA ESPADA ESPAÇO ESPUMA ESTAÇÃO EXEMPLO FÁBRICA FAMÍLIA FAZENDA FEIJÃO
FESTA FILME FLOR FOLHA FONTE FORNO FRUTA GARRAFA GATO GELO GIRAFA GOIABA GRAMA
GUARDA GUITARRA HOMEM HOTEL ILHA IMAGEM JACARÉ JOGO JORNAL LÁPIS LEITE LIVRO LUA
MACACO MAÇÃ MALA MANGA MÃO MAPA MÁQUINA MARAVILHA MESA MILHO MUNDO MÚSICA NAVIO
NOITE NOME NUVEM OLHO ORELHA OURO PÁSSARO PATO PEIXE PEDRA PINCEL PISCINA PLANTA
PONTE PRAIA PRATO QUADRO QUARTO RÁDIO RATO REDE RODA ROUPA RUA SALADA SAPO SOL
SOMBRA SONHO TERRA TIGRE TOALHA TREM TUBARÃO URSO UVA VACA VENTO VIDRO VIOLÃO
ABAJUR ABISMO ABRAÇO ACERTO ACÚMULO ADULTO ÁGUA ÁGUIA ALDEIA ALEGRIA ALTURA AMOR
ÂNCORA ANEL ANJO APOSTA ARARA ARCO ARTE ASA ÁUDIO AULA AUTOR AVE AVISO
BALEIA BANDEJA BARRACA BASTÃO BATERIA BELEZA BENGALA BILHETERIA BIGODE BILHETE
BONECA BORRACHA BRINCO BRUXA CABANA CABEÇA CACHOEIRA CALENDÁRIO CALOR CAMARÃO CANELA
CANOA CAPA CARVÃO CASACO CAVALEIRO CELEIRO CESTA CHAPÉU CHÃO CHEIRO CINTO CLASSE
COBRA COLEGA COLÉGIO COLUNA COMÉDIA CONCERTO CONTO CORREDOR CORTINA CRAVO CRUZEIRO
DECISÃO DESEJO DESTINO DEVAGAR DIÁRIO DIREITA DÚVIDA EMOÇÃO EMPRESA ENCONTRO ENTRADA
EQUIPE ERVILHA ESCUDO ESQUILO ESTRADA ESTUDO FACA FANTASIA FEIRA FERRO FIGURA FLAUTA
FOGO FOTOGRAFIA FUMAÇA FUTEBOL GALHO GALÁXIA GARFO GAROTO GASTO GENTE GOTA GRUPO
GUERRA HERÓI HORA HUMOR IDEIA IDIOMA INÍCIO INSETO INSTRUMENTO IRMÃO JANTAR JOVEM
JUIZ LAGOA LÂMPADA LATA LENÇOL LÍNGUA LIXO LOJA LUVA MADEIXA MANTEIGA MARÉ MASSA
MÉDICO MEIA MEMÓRIA MERCADO METAL MINUTO MOEDA MOTO MOVIMENTO MUSEU NARIZ NINHO
NÚMERO OBJETO OBRA ONDA ÔNIBUS OPINIÃO ÓRGÃO OVELHA OVO PALCO PALHAÇO PÃO PAPEL
PARQUE PASSEIO PASTA PAVÃO PENA PERFUME PERGUNTA PESSOA PIANO PICOLÉ PIMENTA PINTURA
PRAÇA PREÇO PROBLEMA PROFESSOR PROJETO QUEBRA QUINTAL RAIZ RELATO RESPOSTA RETRATO
RIO ROSA ROSTO SAÍDA SALA SAÚDE SELVA SINAL SISTEMA SOCIEDADE SUCO TAMANHO TAPETE
TARDE TEATRO TELEFONE TEMPO TEXTO TIPO TINTA TORRE TRILHA TROFÉU TÚNEL TURMA
ÚLTIMO UNIDADE VALOR VARANDA VEÍCULO VIDA VILA VITÓRIA VIZINHO VOO XÍCARA ZEBRA
ABERTURA AÇÃO ACORDO AÇUDE ADEUS AGÊNCIA AGOSTO ALCANCE ALIANÇA AMIGO ANO APRENDIZ
ATENÇÃO ATITUDE AVENIDA BALDE BARRIL BATALHA BOLSA BRANCO BRILHO BURACO
CABRA CADEADO CALÇA CAJU CANAL CANECA CAPITAL CARTAZ CASCA CÉU CHINELO CLIMA
CÓDIGO COLORIDO CONVITE COTOVELO CRIATURA CUPOM CURSO DETALHE DISTÂNCIA DOCUMENTO
ENFEITE EQUILÍBRIO ESCOLHA ESPERANÇA ESQUERDA ESTÁTUA ESTOJO FACE FATOR FEVEREIRO
FINAL FLECHA FLOCO FRASE GARAGEM GÊMEOS GRITO HÁBITO ÍNDICE JABUTI LEÃO
LIMÃO LINHA LOUÇA MALHA MÁSCARA MENSAGEM MIRAGEM MOLHO MOTOR NEVE NORTE ÓCULOS
PACIÊNCIA PADARIA PAÍS PALÁCIO PANDEIRO PEITO PETECA PILHA POMBO POSTE PROVA PÚBLICO
QUIOSQUE RAINHA RECADO REGRA REMÉDIO RISO RITMO SABOR SACOLA SALTO SÁBADO
SEGUNDO SEMANA SEREIA SINO SORTE SUPERFÍCIE TECIDO TELHADO TÍTULO TRÂNSITO VERÃO
`.trim().split(/\s+/)

// Cada bloco acrescenta relações menos diretas entre letras e posições.
const novasRegras = [
  ["têm pelo menos oito letras", p => p.length >= 8],
  ["terminam em vogal", p => /[AEIOU]$/.test(p)],
  ["começam com consoante", p => /^[^AEIOU]/.test(p)],
  ["têm A na primeira metade (incluindo o centro)", p => p.slice(0, Math.ceil(p.length / 2)).includes("A")],
  ["têm R depois da primeira letra", p => p.slice(1).includes("R")],
  ["têm um número par de letras", p => p.length % 2 === 0],
  ["têm exatamente três consoantes", p => consoantes(p).length === 3],
  ["têm pelo menos duas letras A", p => /A.*A/.test(p)],
  ["têm exatamente um E", p => p.split("E").length === 2],
  ["têm mais consoantes que vogais", p => consoantes(p).length > vogais(p).length],
  ["repetem uma consoante", p => /(.).*\1/.test(consoantes(p))],
  ["têm as vogais em ordem alfabética", p => ordenadas(vogais(p))],
  ["têm a primeira vogal antes da última no alfabeto", p => vogais(p)[0] < vogais(p).at(-1)],
  ["têm duas vogais diferentes nas três primeiras letras", p => distintas(vogais(p.slice(0,3))) === 2],
  ["têm três consoantes distintas", p => distintas(consoantes(p)) === 3],
  ["têm a primeira letra depois da última no alfabeto", p => p[0] > p.at(-1)]
]
const consoantes = p => p.replace(/[AEIOU]/g, "")
const ordenadas = p => p === [...p].sort().join("")
const criterios = [...regras, ...novasRegras]
const dificuldades = ["Moderada", "Intermediária", "Difícil", "Muito difícil"]
const niveis = [
  [1,2,4,14,15,16,18,21],
  [5,9,11,17,19,20,22,24],
  [0,6,7,10,12,13,23],
  [3,8,25,26,27,28,29]
]

// Um bit por regra. Para cada um dos quatro membros, marcamos os
// critérios em que ele diverge dos outros três. A quinta palavra precisa
// concordar com ele nesses critérios para impedir outro resultado de 4 a 1.
const banco = [...new Set([...vocabulario, ...palavrasNovas])].map(palavra => {
  const p = palavra.normalize("NFD").replace(/\p{M}/gu, "")
  const bits = criterios.reduce((b, [, aceita], i) => aceita(p) ? b | (1 << i) : b, 0)
  return {palavra, bits}
})
const grupos = criterios.map((_, i) => [
  banco.filter(w => w.bits & (1 << i)),
  banco.filter(w => !(w.bits & (1 << i)))
])

function montarGrupo(indice, usadas, sorteio) {
  const [dentro, fora] = grupos[indice].map(lista => embaralhar(lista.filter(w => !usadas.has(w)), sorteio))
  for (let tentativa = 0; tentativa < 3000; tentativa++) {
    const quatro = tentativa ? Array.from({length:4}, () => dentro[Math.floor(sorteio() * dentro.length)]) : dentro.slice(0,4)
    if (new Set(quatro).size !== 4) continue
    const [a,b,c,d] = quatro.map(w => w.bits)
    const impares = a ^ b ^ c ^ d
    const maioria = (a & b) | (c & d)
    const alvo = fora.find(w => ((w.bits ^ maioria) & impares) === impares)
    if (alvo) return [...quatro, alvo]
  }
}

const semanas = new Map()
function tentarSemana(inicio) {
  let estado = inicio
  function sorteio() {
    estado = (Math.imul(estado, 1664525) + 1013904223) >>> 0
    return estado / 4294967296
  }
  const usadas = new Set()
  const filas = niveis.map(nivel => embaralhar([...nivel], sorteio))
  return Array.from({length:7}, () => filas.map(fila => {
    for (const indice of fila) {
      const grupo = montarGrupo(indice, usadas, sorteio)
      if (!grupo) continue
      fila.splice(fila.indexOf(indice), 1)
      grupo.forEach(w => usadas.add(w))
      const palavras = grupo.map(w => w.palavra)
      const intrusa = palavras.at(-1)
      const regra = "Só " + intrusa + " foge à regra. As demais " + criterios[indice][0] + "."
      return {palavras: embaralhar(palavras, sorteio), intrusa, regra}
    }
    return null
  }))
}

function gerarSemana(inicio) {
  // Se uma fila se esgotar, refaz a semana inteira com outra semente.
  for (let tentativa = 0; tentativa < 5; tentativa++) {
    const semana = tentarSemana(inicio + tentativa * 7919)
    if (semana.every(dia => dia.every(Boolean))) return semana
  }
  throw new Error("Não foi possível gerar a semana " + inicio)
}

function desafioDoDia(data, indice = 0) {
  const dia = Date.parse(data) / 86400000
  const segunda = dia - (dia + 3) % 7
  if (!semanas.has(segunda)) semanas.set(segunda, gerarSemana(segunda))
  const rodada = semanas.get(segunda)[dia - segunda][indice]
  return {...rodada, palavras: [...rodada.palavras], palpites: []}
}
