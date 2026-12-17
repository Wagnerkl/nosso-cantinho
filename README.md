# Nosso Cantinho ❤️

Site do casal: contador de tempo juntos, galeria de fotos e um diário diário de "Ela" e "Ele".

## Como usar
Abra o `index.html` no navegador ou publique pelo GitHub Pages (Settings → Pages → branch `main`).

## O que personalizar (início do `script.js`)
- `DATA_INICIO`: data do início do relacionamento (o mês começa em 0).
- `FOTOS`: lista de fotos em `assets/img/`.
- `FRASES`: frases do dia.
- `ESPECIAIS`: datas com mensagem e confete (aniversários, mesversário).

## Como os dados são salvos
Por enquanto no `localStorage`, separado por dia. Cada aparelho guarda os próprios registros.

## Próximo passo
Sincronizar entre os dois celulares com Firebase (Auth + Firestore, regras permitindo só os dois usuários).

> Se o repositório for público, as fotos também ficam públicas.
