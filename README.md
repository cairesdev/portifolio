# cairesdev.cloud

Portfólio em Next.js, em português, inglês e espanhol, publicado na Cloudflare Workers
com o adaptador OpenNext.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Para testar como vai rodar na Cloudflare, use `npm run preview`.

## Onde mexer

| O quê | Onde |
|---|---|
| Textos (pt, en, es) | `src/content/` |
| Páginas | `src/app/[lang]/` |
| Componentes e formas animadas | `src/components/` |
| Cores e animações | `src/app/globals.css` |
| Redes sociais e endereço do site | `src/lib/site.ts` |
| Redirecionamento de idioma | `next.config.ts` |
| Configuração da Cloudflare | `wrangler.jsonc` e `open-next.config.ts` |

## Currículo

Os botões "Baixar currículo" só aparecem quando existe `public/curriculo.pdf`. O arquivo fica
público: use uma versão sem telefone, e-mail e endereço. Depois de adicionar, publique de novo.

## Formulário de contato

Envia por SMTP. No computador, copie `.env.example` para `.env` e preencha. Sem os dados, o
formulário avisa que está indisponível e nada é enviado.

Na Cloudflare, cadastre `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` e `CONTACT_TO` como
Secrets em Workers & Pages → `portifolio-cairesdev` → Settings → Variables and Secrets.
Use a porta 465 (a porta 25 é bloqueada) e envie uma mensagem de teste depois de publicar.

## Publicar na Cloudflare

Em Settings → Build do Worker:

| Campo | Valor |
|---|---|
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |

O nome em `wrangler.jsonc` precisa ser igual ao do Worker. Cada envio para a `main` publica uma
nova versão. Para usar o domínio, adicione `cairesdev.cloud` em Settings → Domains & Routes.
