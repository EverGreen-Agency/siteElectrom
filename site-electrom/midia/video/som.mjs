/** Trilha e efeitos sonoros gerados por código, sem música de terceiros. */
import { writeFileSync } from 'node:fs';

const TAXA = 44100;
const BPM = 100;
const nota = (semitons) => 110 * 2 ** (semitons / 12); // 0 = lá de 110 Hz

/** Acordes em semitons a partir do lá: lá menor, fá, dó e sol, com cor suave. */
const ACORDES = [[0, 7, 10, 15], [-4, 3, 7, 12], [3, 7, 10, 14], [-2, 5, 9, 14]];

/** Gerador de ruído fixo: o mesmo vídeo sai igual todas as vezes. */
function ruidoFixo(semente = 7) {
  let estado = semente;
  return () => {
    estado = (estado * 1664525 + 1013904223) >>> 0;
    return estado / 2147483648 - 1;
  };
}

export function gravarTrilha(caminho, { cena, marca, total }, efeitos) {
  const amostras = Math.ceil(total * TAXA);
  const canais = [new Float32Array(amostras), new Float32Array(amostras)];
  const ruido = ruidoFixo();
  const somar = (inicio, duracao, volume, lado, onda) => {
    const de = Math.max(0, Math.round(inicio * TAXA));
    const ate = Math.min(amostras, Math.round((inicio + duracao) * TAXA));
    const [e, d] = [Math.cos(((lado + 1) * Math.PI) / 4), Math.sin(((lado + 1) * Math.PI) / 4)];
    for (let i = de; i < ate; i += 1) {
      const s = onda((i - de) / TAXA) * volume;
      canais[0][i] += s * e;
      canais[1][i] += s * d;
    }
  };
  const seno = (f, t) => Math.sin(2 * Math.PI * f * t);

  // Base: acordes longos e macios, sempre presentes.
  const batida = 60 / BPM;
  const compasso = batida * 4;
  for (let c = 0; c * compasso < total; c += 1) {
    const acorde = ACORDES[c % ACORDES.length];
    const inicio = c * compasso;
    acorde.forEach((semitom, i) => {
      const f = nota(semitom + 12);
      somar(inicio, compasso + 0.6, 0.02, (i - 1.5) / 2, (t) => {
        const forma = Math.min(1, t / 0.5) * Math.min(1, Math.max(0, (compasso + 0.6 - t) / 0.6));
        return forma * (seno(f, t) + 0.5 * seno(f * 1.003, t) + 0.28 * seno(f * 2.001, t) + 0.1 * seno(f * 3, t));
      });
    });
    // Pulso e baixo entram depois da abertura e descansam nas viradas.
    const calmo = inicio < cena.norma.inicio - 0.2 || (inicio >= cena.virada.inicio - 1 && inicio < marca.industrias - 1) || inicio > cena.fim.inicio;
    if (calmo) continue;
    for (let b = 0; b < 4; b += 1) {
      const quando = inicio + b * batida;
      somar(quando, 0.5, 0.075, 0, (t) => Math.exp(-t * 6) * Math.min(1, t / 0.006) * seno(nota(acorde[0]) / 2, t));
      if (b % 2 === 0) somar(quando, 0.22, 0.12, 0, (t) => Math.exp(-t * 20) * Math.sin(2 * Math.PI * (48 * t + 3.2 * (1 - Math.exp(-t * 26)))));
      for (let o = 0; o < 2; o += 1) {
        const f = nota(acorde[(b * 2 + o) % acorde.length] + 24);
        somar(quando + o * (batida / 2), 0.42, 0.017, o ? 0.55 : -0.55, (t) => Math.exp(-t * 9) * Math.min(1, t / 0.004) * (seno(f, t) + 0.3 * seno(f * 2, t)));
      }
    }
  }

  const SONS = {
    tique: (t0, v) => somar(t0, 0.05, 0.12 * v, 0, (t) => Math.exp(-t * 130) * (seno(2100, t) + 0.4 * ruido())),
    toque: (t0, v) => somar(t0, 0.22, 0.075 * v, 0, (t) => Math.exp(-t * 19) * Math.min(1, t / 0.003) * (seno(784, t) + 0.4 * seno(1568, t))),
    acerto: (t0, v) => [0, 0.09].forEach((atraso, i) => somar(t0 + atraso, 0.6, 0.06 * v, i ? 0.3 : -0.3, (t) => Math.exp(-t * 7) * Math.min(1, t / 0.004) * seno(i ? 1318.5 : 987.8, t))),
    impacto: (t0, v) => {
      somar(t0, 0.9, 0.34 * v, 0, (t) => Math.exp(-t * 5.5) * Math.sin(2 * Math.PI * (38 * t + 2.6 * (1 - Math.exp(-t * 16)))));
      somar(t0, 0.16, 0.09 * v, 0, (t) => Math.exp(-t * 34) * ruido());
    },
    sopro: (t0, v) => {
      let grave = 0;
      let medio = 0;
      somar(t0, 0.55, 0.32 * v, 0, (t) => {
        const x = t / 0.55;
        const abertura = 0.02 + 0.2 * Math.sin(Math.PI * x) ** 2;
        medio += abertura * (ruido() - medio);
        grave += 0.02 * (medio - grave);
        return Math.sin(Math.PI * x) ** 2 * (medio - grave);
      });
    },
    subida: (t0, v) => {
      let filtro = 0;
      somar(t0, 1.9, 0.2 * v, 0, (t) => {
        const x = t / 1.9;
        filtro += (0.02 + 0.28 * x * x) * (ruido() - filtro);
        return x ** 2 * filtro + 0.16 * x ** 2 * Math.sin(2 * Math.PI * (180 * t + 95 * t * t));
      });
    },
    risco: (t0, v) => {
      let filtro = 0;
      somar(t0, 0.6, 0.14 * v, 0.2, (t) => {
        filtro += 0.35 * (ruido() - filtro);
        return Math.sin((Math.PI * t) / 0.6) * (ruido() - filtro) * 0.5;
      });
    },
  };
  for (const [instante, tipo, volume] of efeitos) SONS[tipo](instante, volume);

  // Entrada e saída suaves.
  for (let i = 0; i < amostras; i += 1) {
    const t = i / TAXA;
    const forma = Math.min(1, t / 0.05, (total - t) / 1.2);
    canais[0][i] *= forma;
    canais[1][i] *= forma;
  }

  const wav = Buffer.alloc(44 + amostras * 4);
  wav.write('RIFF', 0);
  wav.writeUInt32LE(36 + amostras * 4, 4);
  wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(2, 22);
  wav.writeUInt32LE(TAXA, 24);
  wav.writeUInt32LE(TAXA * 4, 28);
  wav.writeUInt16LE(4, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(amostras * 4, 40);
  for (let i = 0; i < amostras; i += 1) {
    canais.forEach((canal, c) => wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, canal[i])) * 32767), 44 + i * 4 + c * 2));
  }
  writeFileSync(caminho, wav);
}
