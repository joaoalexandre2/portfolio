# Portfólio · João Kirst

Página pessoal de apresentação profissional: sobre mim, experiência, tecnologias e contato. Publicada em [portfolio-seven-gold-yq4du7cbks.vercel.app](https://portfolio-seven-gold-yq4du7cbks.vercel.app).

## Objetivo

Apresentar a trajetória profissional e as tecnologias usadas em uma página única, que um recrutador ou líder técnico consiga percorrer em poucos minutos.

## Funcionalidades

Tudo está implementado no `index.html`:

- **Layout responsivo:** menu lateral no celular e navegação fixa no topo.
- **Modo escuro:** alterna o tema e guarda a escolha no `localStorage`.
- **Texto animado** na apresentação.
- **Seções:** sobre, experiência, habilidades e contato.
- **Carrossel** de tecnologias.
- **Acordeão** com a experiência profissional.
- **Animações de rolagem** com AOS.
- **Botão de voltar ao topo.**

## Tecnologias

- HTML5 e JavaScript puro, sem framework nem etapa de build
- [Tailwind CSS](https://tailwindcss.com/) carregado por CDN
- [AOS](https://michalsnik.github.io/aos/) para as animações de rolagem
- [Lucide](https://lucide.dev/) para os ícones
- Ícones de tecnologias do [Devicon](https://devicon.dev/), por CDN
- Fonte [Inter](https://fonts.google.com/specimen/Inter)
- Publicado na [Vercel](https://vercel.com/)

## Estrutura

```
├── index.html                  # página inteira: HTML, estilos e scripts
├── scripts/verificar-recursos.mjs  # falha se houver endereços de exemplo ou locais
├── package.json                # scripts de teste e dependência de validação
├── .github/workflows/ci.yml    # CI: roda os testes a cada push e pull request
└── README.md
```

## Testes

```bash
npm ci
npm test
```

O `npm test` faz duas verificações:

- **Validação do HTML** com [html-validate](https://html-validate.org/), que checa estrutura, botões com tipo e texto acessível.
- **Verificação de recursos**, que falha se a página apontar para `example.com`, `localhost` ou `127.0.0.1`.

O mesmo roda no CI do GitHub Actions.

## Como executar

Não precisa instalar nada. Abra o `index.html` no navegador, ou use um servidor local:

```bash
git clone https://github.com/joaoalexandre2/portfolio.git
cd portfolio
npx serve .
```

É preciso internet para carregar os estilos e ícones pelos CDNs.

## Limitações conhecidas

- **Dependência de CDN:** Tailwind, AOS, Lucide, Devicon e a fonte são carregados de fora. Sem internet, a página perde o estilo.
- **Testes cobrem só a estrutura.** O `npm test` valida o HTML e os endereços, mas não testa o comportamento no navegador (modo escuro, carrossel e animações). Essa parte ainda é verificada manualmente.
- **Tudo em um arquivo:** HTML, CSS e JavaScript ficam juntos, o que torna a manutenção mais difícil conforme a página cresce.
- **Conteúdo com ícone de tecnologia por imagem:** os ícones vêm de um CDN de terceiros e podem deixar de existir.

## Contato

Veja o [portfólio online](https://portfolio-seven-gold-yq4du7cbks.vercel.app), o meu [GitHub](https://github.com/joaoalexandre2) e o meu [LinkedIn](https://www.linkedin.com/in/joaokirst/).

---

<div align="center">
Feito por <a href="https://github.com/joaoalexandre2">João Alexandre</a>
</div>
