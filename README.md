# Portfólio 3D

Portfólio pessoal com um avatar 3D e uma experiência guiada pelo scroll: da apresentação até aos projetos e contactos, tudo numa única cena.

**Site:** https://www.henriquecorreia.dev/

![Hero Preview](public/hero.png)

## O que tem

- Avatar 3D animado
- Animação controlada pelo scroll, com uma timeline GSAP ligada ao progresso do `ScrollControls` do drei
- Secções: apresentação, sobre mim, tecnologias, projetos e contactos
- Estado de loading, para a experiência só começar depois de tudo carregado
- Dados dos projetos e das tecnologias separados do código dos componentes

## Stack

- React + TypeScript
- Three.js com `@react-three/fiber` e `@react-three/drei`
- GSAP
- Tailwind CSS

## Correr localmente

```bash
git clone https://github.com/correia-henrique16/portfolio-3d.git
cd portfolio-3d
npm install
npm run dev
```

Para testar o build de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
├── assets/        # imagens e ícones
├── components/    # modelos 3D, e componentes da UI e da cena
├── data/          # projetos e tecnologias
└── hooks/         # ex.: useSceneTimeline
```
