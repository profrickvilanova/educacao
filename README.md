# Conecta Escola — Portal de temas escolares

Projeto estático em HTML, CSS e JavaScript, pronto para publicar no GitHub Pages.

## Estrutura
- `index.html`: página inicial com cabeçalho, texto de divulgação e 12 botões/cartões de acesso.
- `pages/`: 12 páginas secundárias, uma para cada tema.
- `assets/style.css`: identidade visual e layout responsivo.
- `assets/script.js`: criação dinâmica dos 12 cartões.
- `assets/*.svg`: ilustrações vetoriais locais.

## Personalização
1. Para trocar o nome do portal, edite os textos `Conecta Escola` em `index.html` e nas páginas de `pages/`.
2. Para inserir seu próprio banner/foto, substitua `assets/hero-learning.svg` e mantenha o nome do arquivo, ou altere o caminho no `index.html`.
3. Para alterar os assuntos, edite o array `topics` em `assets/script.js` e os conteúdos correspondentes em `pages/tema-XX.html`.
4. Para mudar cores, ajuste as variáveis no início de `assets/style.css`.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (por exemplo, `conecta-escola`).
2. Envie todos os arquivos e pastas deste projeto para a raiz do repositório.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
6. Aguarde a publicação. O GitHub exibirá o endereço do site na seção Pages.

Não é necessário instalar dependências nem executar servidor: basta abrir `index.html` no navegador.
