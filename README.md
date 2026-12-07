# Obra Prima Engenharia — Landing page

Site/portfólio da **Obra Prima Engenharia** (manutenção condominial, laudos e inspeções).
HTML, CSS e JavaScript puros, sem build: dá para hospedar em qualquer lugar (GitHub Pages, Netlify, Vercel).

## Como editar o conteúdo

Quase tudo fica em **`js/dados.js`**:

- `PERFIL`: nome, responsável técnico, CREA, região, WhatsApp, e-mail e Instagram.
  Campo vazio (`""`) some do site sozinho.
- `PROJETOS`: as obras. `status` pode ser `"concluido"`, `"andamento"` ou `"futuro"`.
  Para obras em andamento, `progresso` (0–100) mostra uma barra de andamento.
  Para usar foto real, salve em `img/projetos/` e preencha `imagem: "img/projetos/arquivo.jpg"`.
- `DEPOIMENTOS`: só aparecem no site quando a lista tiver pelo menos um.

Foto do engenheiro: veja o comentário na seção "Sobre" do `index.html`.

## Rodar localmente

```powershell
npx http-server -p 5500 -c-1
```

Depois abra http://localhost:5500.

## Estrutura

```
index.html      página
css/style.css   estilos
js/dados.js     conteúdo editável
js/main.js      comportamento (filtros, modal, formulário → WhatsApp)
```
