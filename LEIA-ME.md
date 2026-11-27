# ZENTRAX AI — primeira versão da interface

## Como publicar no GitHub Pages

1. Abra seu repositório `ZENTRAX.github.io` no GitHub.
2. Clique em **Add file** → **Upload files**.
3. Extraia este ZIP no computador.
4. Envie os arquivos `index.html`, `style.css`, `app.js` e a pasta `assets`.
5. Clique em **Commit changes**.
6. Aguarde a publicação do GitHub Pages e atualize o endereço do site.

## O que já funciona nesta versão

- Interface responsiva com tema preto e verde neon.
- Área de conversa demonstrativa.
- Nova conversa e histórico local.
- Renomear conversa (clique direito no computador ou toque longo no celular).
- Apagar conversa.
- Biblioteca demonstrativa de scripts.
- Editor visual de demonstração com alteração de texto, cores e arredondamento.
- Salvamento local no navegador.

## O que ainda NÃO está conectado

Esta versão é um protótipo de interface. Ela ainda não tem:
- Modelo de IA real.
- Cadastro/login seguro.
- Sincronização de conversas entre dispositivos.
- Comunidade pública real ou publicação segura de scripts.
- Banco de dados na nuvem.
- Sincronização completa do editor visual com código de projetos.

Essas funções precisam de backend, autenticação, banco de dados e uma API de IA. **Nunca coloque uma chave secreta de API dentro de `app.js` ou de qualquer arquivo publicado no GitHub Pages.** A chave deve ficar protegida no servidor.

## Estrutura

- `index.html` — estrutura das páginas.
- `style.css` — aparência e responsividade.
- `app.js` — interações do protótipo.
- `assets/mascote.gif` — mascote fornecido pelo criador (se incluído).
