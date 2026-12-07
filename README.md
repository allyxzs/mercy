<div align="center">
  <img src="assets/mercy-logo.png" alt="Mercúrio em tons cobre, iluminado pelo Sol" width="180" />
  <h1>Mercy — Mercury Explorer</h1>
  <p><strong>Uma missão interativa ao planeta mais veloz do Sistema Solar.</strong></p>
  <p>Acompanhe a órbita de Mercúrio, explore seu relógio planetário e conheça seus extremos térmicos.</p>
  <p><img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /> <img src="https://img.shields.io/badge/Vite-6.x-9B5DE5?style=flat-square&logo=vite&logoColor=white" alt="Vite" /> <img src="https://img.shields.io/badge/release-v1.0.0-EFAB69?style=flat-square" alt="Versão 1.0.0" /></p>
</div>

<p align="center"><img src="assets/mercy-preview.png" alt="Prévia do explorador orbital Mercy" width="920" /></p>

> **Mercy** é uma aventura de ciência na família Sunny: um jeito visual e acessível de explorar mundos do nosso Sistema Solar.

## Uma missão para explorar Mercúrio

Mercy transforma fatos sobre Mercúrio em uma experiência interativa no navegador. O foco é a jornada orbital do planeta: acompanhe os dias do ano mercuriano e veja a distância ao Sol e a velocidade orbital estimadas mudarem ao longo da órbita elíptica.

## O que você encontra

- **Simulador orbital:** mova o controle pelo ano de Mercúrio e acompanhe a posição do planeta em uma órbita elíptica.
- **Distância e velocidade:** veja estimativas calculadas para cada posição orbital.
- **Painel de extremos:** compare as temperaturas na face iluminada e no lado noturno.
- **Relógio mercuriano:** entenda como o período de rotação se relaciona com o ano e com o dia solar do planeta.
- **Experiência responsiva:** interface adaptada para desktop e celular, sem conta ou serviço externo em tempo de execução.

<p align="center"><img src="assets/mercy-orbit.gif" alt="Mercúrio percorrendo sua órbita ao redor do Sol" width="860" /></p>

## Como funciona o simulador

O controle percorre 88 dias terrestres. A posição é obtida por meio da equação de Kepler para uma órbita elíptica simplificada. A velocidade é estimada pela equação vis-viva:

```text
r = a × (1 − e × cos(E))
v = √[μ × (2/r − 1/a)]
```

Aqui, `a` é o semieixo maior da órbita, `e` é sua excentricidade, `E` é a anomalia excêntrica e `μ` é o parâmetro gravitacional do Sol. Os valores representam um modelo educativo aproximado; o desenho da órbita não está em escala com o Sol ou o planeta.

## Alguns dados sobre Mercúrio

| Característica | Valor aproximado |
| --- | ---: |
| Duração do ano | 88 dias terrestres |
| Período de rotação | 59 dias terrestres |
| Dia solar (de nascer do Sol a nascer do Sol) | 176 dias terrestres |
| Distância ao Sol | 0,31 a 0,47 UA |
| Temperatura na face iluminada | até 430 °C |
| Temperatura no lado noturno | até −180 °C |
| Diâmetro | 4.879 km |

Os valores são educativos e arredondados. Consulte a [página de fatos sobre Mercúrio da NASA](https://science.nasa.gov/mercury/facts/) e a [ficha planetária do NASA NSSDC](https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html) para referências e detalhes.

## Tecnologia escolhida

**TypeScript + Vite** oferece uma combinação adequada para este explorador: tipagem ajuda a manter os cálculos e as interações previsíveis; Vite gera uma aplicação web estática, rápida e leve. O Mercy não precisa de backend: o simulador roda no próprio navegador.

## Executar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Para criar e visualizar a versão otimizada:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
Mercy/
├── assets/          # Logo, prévia da interface e GIF orbital
├── src/
│   ├── main.ts      # Simulador, cálculos e interface
│   └── style.css    # Tema e layout responsivo
├── index.html
├── package.json
└── README.md
```

## Acessibilidade e privacidade

O controle orbital usa um campo nativo com rótulo acessível. As animações respeitam a preferência de movimento reduzido do sistema. Os cálculos são feitos localmente e nenhum dado pessoal é coletado ou enviado.

---

<div align="center"><sub>Uma jornada curta até o Sol, com curiosidade de sobra. Parte da família Sunny ☀️🌙🌍✨</sub></div>
