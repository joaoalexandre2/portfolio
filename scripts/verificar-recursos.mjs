// Falha se a página apontar para endereços de exemplo ou locais, que quebram em produção.
import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const proibidos = /https?:\/\/(example\.com|localhost|127\.0\.0\.1)/gi;
const encontrados = [...html.matchAll(proibidos)].map((m) => m[0]);

if (encontrados.length > 0) {
  console.error(`Endereços não permitidos em index.html: ${[...new Set(encontrados)].join(", ")}`);
  process.exit(1);
}

console.log("Nenhum endereço de exemplo ou local em index.html.");
