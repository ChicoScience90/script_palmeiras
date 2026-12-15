# Script Palmeiras 💚🐷

Manda a história completa do Palmeiras, linha por linha, para aquele amigo chato no WhatsApp.

São **728 mensagens**, e o envio leva uns **7 minutos**.

## O que você precisa

- Um computador com Chrome, Edge ou outro navegador baseado no Chromium.
- O WhatsApp Web conectado ([web.whatsapp.com](https://web.whatsapp.com)).
- O arquivo `script.js` deste projeto.

O script não funciona pelo celular.

## Como usar

1. Abra o WhatsApp Web e entre na conversa da vítima.
2. Aperte **F12** (ou `Ctrl + Shift + J`) para abrir as ferramentas do desenvolvedor e clique na aba **Console**.
3. Abra o `script.js`, selecione tudo (`Ctrl + A`) e copie (`Ctrl + C`).
4. Cole no Console (`Ctrl + V`) e aperte **Enter**.
5. Espere. Cada mensagem enviada aparece no Console com um contador, por exemplo `42/728 ...`.

No fim, aparece `Código finalizado, 728 mensagens enviadas`.

> **O Chrome não deixa colar?** Na primeira vez, ele mostra um aviso e pede para você digitar `allow pasting` (ou `permitir colar`, se estiver em português). Digite, aperte Enter e cole de novo.

## Durante o envio

- **Deixe a aba do WhatsApp aberta e visível.** Se você trocar de aba ou minimizar o navegador, o envio pode ficar lento ou parar.
- **Não clique no campo de mensagem nem digite nada.** O script usa esse campo para escrever as mensagens.
- **Para parar no meio,** recarregue a página com **F5**. As mensagens que já foram continuam enviadas.

## Se der erro

| Mensagem no Console | O que fazer |
|---|---|
| `Não há uma conversa aberta` | Abra a conversa antes de colar o script. |
| `Campo de mensagem não encontrado` | Clique na conversa, confira se dá para digitar nela e rode de novo. |
| `Parei na mensagem X: o WhatsApp não enviou` | O botão de enviar não funcionou. Recarregue a página e rode de novo. Se continuar, o WhatsApp provavelmente mudou o site: tire um print do Console e mande para quem fez o script. |
| Erro vermelho logo ao colar | Você copiou só parte do arquivo. Copie o `script.js` inteiro de novo. |

Se você rodar de novo depois de um erro, o envio recomeça da primeira mensagem.

## Como mudar o texto

O texto fica no `script.js`, entre `` enviarScript(` `` e `` `).then ``.

- **Cada linha vira uma mensagem.** Linhas em branco são ignoradas.
- **Negrito:** use asteriscos, como `*Título*`, igual no WhatsApp.
- **Emojis** funcionam normalmente.
- **Não use crase (`` ` ``) nem `${` no texto.** Esses caracteres quebram o script. Se precisar de aspas, use as normais (`"`).

## Aviso

Mandar centenas de mensagens seguidas pode irritar seu amigo de verdade, e o WhatsApp pode restringir contas que enviam mensagens demais. Use com quem aguenta a zoeira. Avanti, Palestra!
