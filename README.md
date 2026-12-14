# victor-yazigi-site

Site pessoal e currículo online de **Victor Yazigi**, desenvolvedor Full Stack. Publicado em https://oyazigi.github.io/

## Destaques técnicos

- HTML, CSS e JavaScript puros (ES modules), sem frameworks e sem etapa de build.
- Acessível: HTML semântico, link "pular para o conteúdo", foco visível, `aria-*`, respeita `prefers-reduced-motion`.
- Tema claro/escuro (segue o sistema, sem piscar na carga) e versão em português e inglês.
- Projetos carregados ao vivo pela API do GitHub, com cache local, timeout e lista de reserva. Conteúdo remoto é montado só com APIs do DOM (nada de `innerHTML`).
- Content Security Policy restrita, sem scripts ou estilos inline.
- SEO: metadados Open Graph e dados estruturados `schema.org/Person`.
- O botão "Baixar currículo" usa uma folha de estilo de impressão que transforma a página em um currículo em PDF.
- Deploy automático no GitHub Pages via GitHub Actions.

## Rodar localmente

```bash
python3 -m http.server 8080
```

Depois abra http://localhost:8080.
