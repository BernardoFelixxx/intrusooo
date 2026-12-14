const controleSom = document.getElementById("sound")
let contexto

function tocar(...notas) {
  if (controleSom.ariaPressed !== "true" || !window.AudioContext) return
  try {
    contexto ??= new AudioContext()
    if (contexto.state === "suspended") contexto.resume().catch(() => {})
    const duracao = notas.length === 1 ? 0.065 : 0.18
    notas.forEach((frequencia, indice) => {
      const inicio = contexto.currentTime + indice * 0.085
      const onda = contexto.createOscillator()
      const volume = contexto.createGain()
      onda.frequency.value = frequencia
      volume.gain.setValueAtTime(0, inicio)
      volume.gain.linearRampToValueAtTime(0.075, inicio + 0.008)
      volume.gain.exponentialRampToValueAtTime(0.0001, inicio + duracao)
      onda.connect(volume).connect(contexto.destination)
      onda.start(inicio)
      onda.stop(inicio + duracao)
    })
  } catch {
    controleSom.disabled = true
    controleSom.ariaPressed = "false"
  }
}

function atualizarSom(ativo) {
  controleSom.ariaPressed = String(ativo)
  controleSom.title = ativo ? "Silenciar" : "Ativar som"
}

try {
  atualizarSom(localStorage.getItem("intrus.som") !== "false")
} catch {
  atualizarSom(true)
}
controleSom.onclick = () => {
  atualizarSom(controleSom.ariaPressed !== "true")
  tocar(660)
  try {
    localStorage.setItem("intrus.som", controleSom.ariaPressed)
  } catch {
    // O navegador pode bloquear o armazenamento em arquivos locais.
  }
}

for (const id of ["help", "stats", "close"]) {
  document.getElementById(id).addEventListener("click", () => tocar(520))
}
