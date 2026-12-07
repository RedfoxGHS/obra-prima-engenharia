# Samuel Ferreira — sites de engenharia

Dois sites estáticos (HTML, CSS e JavaScript puros, sem build) no mesmo repositório:

| Página | Endereço | Estilo |
| --- | --- | --- |
| **Obra Prima Engenharia** (manutenção condominial, laudos e inspeções) | `/` | escuro, laranja e cromado, como a logo |
| **Ferreira & Ferreira Engenharia e Arquitetura** (projetos, regularização, vistorias, obras) | `/ferreira/` | claro, azul e prata, como o monograma "FF" |

As duas compartilham o comportamento em `js/main.js` (filtros, galeria de fotos, formulário que abre o WhatsApp)
e se linkam pelo rodapé.

## Como editar o conteúdo

O jeito fácil é o painel do **Pages CMS** (https://app.pagescms.org), configurado em `.pages.yml`:
obras/trabalhos, fotos, depoimentos e contatos das duas empresas, por formulário, inclusive no celular.
Cada vez que se salva no painel, o site se atualiza sozinho em 1 ou 2 minutos.

Por baixo, o conteúdo fica em JSON, um conjunto por página (`dados/` e `ferreira/dados/`):

- `perfil.json`: nome, CREA/CAU, região, WhatsApp, e-mail e Instagram. Campo vazio some do site sozinho.
- `projetos.json`: os cards da galeria. Na Obra Prima, `status` é `"concluido"`, `"andamento"` ou `"futuro"`;
  na Ferreira, é a área (`projetos`, `vistorias`, `regularizacao`, `obras`, `topografia`).
  `fotos` é a lista de imagens (a primeira vira a capa) e `instagram` o link do post.
- `depoimentos.json`: só aparecem no site quando a lista tiver pelo menos um.

Os `js/dados.js` guardam só textos fixos que o painel não edita.

As fotos vieram dos posts do Instagram de cada empresa:
`img/obras/` e `img/equipe/` (Obra Prima) e `ferreira/img/` (Ferreira & Ferreira).

## Rodar localmente

```powershell
npx http-server -p 5500 -c-1
```

Depois abra http://localhost:5500 e http://localhost:5500/ferreira/.

## Estrutura

```
index.html, css/, js/dados.js     Obra Prima
ferreira/index.html, css/, js/    Ferreira & Ferreira
js/main.js                        comportamento compartilhado
img/                              logo e fotos da Obra Prima
ferreira/img/                     monograma, equipe e trabalhos da Ferreira
```
