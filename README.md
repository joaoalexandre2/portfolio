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
├── index.html   # página inteira: HTML, estilos e scripts
└── README.md
```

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
- **Sem testes automatizados e sem CI.** A verificação é manual, no navegador.
- **Tudo em um arquivo:** HTML, CSS e JavaScript ficam juntos, o que torna a manutenção mais difícil conforme a página cresce.
- **Conteúdo com ícone de tecnologia por imagem:** os ícones vêm de um CDN de terceiros e podem deixar de existir.

## Contato

Veja o [portfólio online](https://portfolio-seven-gold-yq4du7cbks.vercel.app), o meu [GitHub](https://github.com/joaoalexandre2) e o meu [LinkedIn](https://www.linkedin.com/in/joaokirst/).

---

<div align="center">
Feito por <a href="https://github.com/joaoalexandre2">João Alexandre</a>
</div>
