# cairesdev.cloud

Portfólio em Next.js, em português, inglês e espanhol. Requer Node 22 ou mais novo.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Produção

```bash
npm run build
npm run start
```

## Onde mexer

| O quê | Onde |
|---|---|
| Textos (pt, en, es) | `src/content/` |
| Páginas | `src/app/[lang]/` |
| Componentes e formas animadas | `src/components/` |
| Cores e animações | `src/app/globals.css` |
| Redes sociais e endereço do site | `src/lib/site.ts` |
| Redirecionamento de idioma | `src/proxy.ts` |

## Currículo

Os botões "Baixar currículo" só aparecem quando existe `public/curriculo.pdf`. O arquivo fica
público: use uma versão sem telefone, e-mail e endereço. Depois de adicionar, gere o build de novo.

## Formulário de contato

Envia por SMTP. Copie `.env.example` para `.env` e preencha, ou cadastre as mesmas variáveis na
hospedagem. Sem elas, o formulário avisa que está indisponível e nada é enviado.

O limite de envios usa o cabeçalho `X-Forwarded-For`, preenchido pela hospedagem ou pelo proxy.

## ESLint

Fica na versão 9: os plugins que vêm com `eslint-config-next` ainda não aceitam a 10.
