# Eutanásia – Auth (cadastro/login)

## Rodar (Windows/Mac/Linux)
1) Copie `.env.example` para `.env` e preencha pelo menos `JWT_SECRET`.
2) Instale:
   - `npm install`
3) Rode:
   - `npm run dev:all`
4) Abra:
   - http://localhost:5173

## Notas
- E-mails só são enviados se você configurar SMTP no `.env`. Sem isso, o servidor apenas registra no console o conteúdo do e-mail.
- Ao cadastrar, o usuário recebe um **código de confirmação (6 dígitos)** por e-mail (expira em 30 min).
- Para reenviar/confirmar, use a tela **/verify-email** após login.
