# Landing page — Planilha Financeira Mensal

Página de divulgação responsiva feita com HTML, CSS e JavaScript puro. Não precisa de Angular, Node ou processo de build: o GitHub Pages consegue publicar os arquivos diretamente.

## 1. Configurar o checkout da Kiwify

Abra `script.js` e encontre a constante `CHECKOUT_URL` no começo do arquivo:

```js
const CHECKOUT_URL = 'COLE_AQUI_SEU_LINK_DA_KIWIFY';
```

Substitua o texto pelo link de checkout do seu produto, mantendo as aspas. Exemplo:

```js
const CHECKOUT_URL = 'https://pay.kiwify.com.br/SEU-CODIGO';
```

Todos os botões de compra da página usam esse mesmo endereço.

## 2. Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie `index.html`, `styles.css`, `script.js`, `README.md` e a pasta `assets`.
3. No repositório, acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde o GitHub Pages publicar e use o endereço apresentado nessa tela.

## 3. Personalizar o conteúdo

- Textos, perguntas frequentes e seções: `index.html`.
- Cores, fontes e layout: `styles.css` (variáveis no início do arquivo).
- Link da Kiwify e comportamento dos botões: `script.js`.

## Observações antes de vender

- Confirme no checkout se o preço, parcelamento, forma de entrega e conteúdo do produto correspondem ao que aparece na página.
- O preço promocional está configurado como R$ 24,90, com preço anterior de R$ 50,00 e menção a 3x de R$ 8,87, seguindo a referência visual enviada.
- A visualização da planilha na página é uma ilustração feita em HTML/CSS; substitua por capturas reais do produto quando quiser mostrar a interface exata.
- A imagem enviada como referência foi mantida em `assets/referencia-visual.webp` para consulta e não é exibida na página.
