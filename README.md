# Suely Lima · SCL Arquitetura e Urbanismo

[Portfólio](https://sclarquitetura.github.io/) · [Apresentação em PDF](https://sclarquitetura.github.io/output/pdf/portfolio-suely-lima.pdf)

Site estático em português, feito com HTML, CSS e JavaScript. O site serve as fontes e mídias localmente. Pode ser aberto pelo arquivo `index.html` ou em um servidor estático.

## Publicação

O GitHub Pages usa a raiz da branch `main` deste repositório. O arquivo `.nojekyll` mantém a publicação estática. Para rodar localmente, use `python3 -m http.server 8000` na raiz e abra `http://localhost:8000/`.

## Como atualizar

- A apresentação, o perfil, os serviços e a lista de projetos ficam em `index.html`.
- Cada projeto tem uma página na raiz. As galerias usam a ordem dos elementos `figure`. Em `.sheet-view`, o atributo `data-label` de cada prancha define o nome exibido no seletor.
- As três perspectivas de abertura ficam em `assets/imagens/capas/`. As páginas internas mostram desenhos, renderizações originais e fotografias do trabalho. Antes de publicar uma nova prancha, confira se o carimbo ou as imagens revelam dados pessoais do cliente.
- O arquivo para download fica em `output/pdf/portfolio-suely-lima.pdf`. Ao trocar o endereço do site ou o WhatsApp, atualize também os links e o QR code do material impresso.
- O cabeçalho e o rodapé fazem parte do HTML de cada página. Se houver mudanças, mantenha o mesmo menu em todas. Sempre confira os endereços no `sitemap.xml`, em `robots.txt` e nos metadados de compartilhamento.

## Créditos

Projetos de Suely Correia Lima Fernandes. As licenças das famílias DM Sans e SCL Display estão em `assets/fontes/`. O nome SCL Display identifica a versão web com subconjunto latino de Linux Libertine Display G.
