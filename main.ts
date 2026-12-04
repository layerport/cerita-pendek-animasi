// SPDX-License-Identifier: MIT
// Entry untuk bounty make.fun "Cerita Pendek Terbaik untuk Animasi AI".
// Program ini menulis satu cerita pendek orisinal berbahasa Indonesia
// ke entry.txt di direktori output. Output deterministik: setiap run
// menulis byte yang sama persis.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const STORY = `Setiap sore, Kirana menancapkan layang-layang kertasnya di pasir Pantai Seroja, lalu mengikatkan selembar surat kecil di ekornya. Surat untuk ayahnya, yang tiga tahun lalu naik kapal ke negeri seberang dan tak pernah pulang. Angin di pantai itu sudah mati sejak ayah pergi, kata orang kampung, sehingga tak satu pun layang-layang Kirana pernah terbang. Tapi ia tetap datang dan tetap menulis: tentang ibu yang makin pendiam, tentang adiknya yang belajar mengeja nama ayah, tentang laut yang terasa makin asin. Sore itu, saat ia mengikat surat keempat puluh, angin tiba-tiba menyentak. Layang-layang itu merenggut dari tangannya, melayang tinggi, membawa suratnya pergi ke arah laut. Kirana mengejarnya sampai ke ujung dermaga, lalu berhenti. Untuk pertama kalinya, ia tidak menangis. Ia melambaikan tangan dan berbisik, "Pergilah. Aku sudah tidak butuh jawaban."`;

function resolveOutputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    process.env.OUTPUT_PATH;
  return resolve(fromEnv ?? "/output");
}

// Direktori output tidak pernah dihapus — di lingkungan grader ia adalah
// sebuah mount; program hanya memastikan direktori itu ada, lalu menulis
// entry.txt di dalamnya.
const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
