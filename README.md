# cairesdev.cloud

Portfólio em Next.js, em português, inglês e espanhol.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Onde mexer

| O quê | Onde |
|---|---|
| Textos (pt, en, es) | `src/content/` |
| Páginas | `src/app/[lang]/` |
| Componentes e formas animadas | `src/components/` |
| Cores e animações | `src/app/globals.css` |
| Redes sociais e endereço do site | `src/lib/site.ts` |

## Currículo

Os botões "Baixar currículo" só aparecem quando existe `public/curriculo.pdf`. O arquivo fica
público: use uma versão sem telefone, e-mail e endereço. Depois de adicionar, gere o build de novo.

## Formulário de contato

Copie `.env.example` para `.env` e preencha os dados de SMTP. Sem eles, o formulário avisa que
está indisponível e nada é enviado.

## Publicar no servidor

1. No DNS, aponte `cairesdev.cloud` (e `www`) para o IP do servidor.
2. Libere as portas 80 e 443.
3. Copie o projeto, crie o `.env` e rode:

```bash
docker compose up -d --build
```

O Caddy emite o certificado HTTPS sozinho. Se o servidor já tiver um proxy reverso, remova o
serviço `caddy` do `docker-compose.yml` e aponte o seu proxy para a porta 3000 do serviço `web`.
O limite de envios do formulário usa o cabeçalho `X-Forwarded-For` enviado pelo proxy.
