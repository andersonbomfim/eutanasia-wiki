const nodemailer = require('nodemailer');

function hasSmtpEnv() {
  return !!(process.env.SMTP_HOST && process.env.SMTP_PORT && process.env.SMTP_FROM);
}

function createTransport() {
  if (!hasSmtpEnv()) return null;
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
  });
}

async function sendMail({ to, subject, text, html }) {
  const from = process.env.SMTP_FROM || 'Eutanásia Wiki <eutanasiawiki@gmail.com>';
  const transport = createTransport();
  const isProd = process.env.NODE_ENV === 'production';

  if (!transport) {
    if (isProd) {
      // Em produção, não silencie e-mails (reset de senha / verificação) sem SMTP configurado.
      throw new Error('SMTP não configurado em produção.');
    }

    // DEV: simula no console (sem HTML)
    console.log('\n[EMAIL SIMULADO]');
    console.log('To:', to);
    console.log('Subject:', subject);
    console.log(text || '');
    console.log('[FIM EMAIL]\n');
    return { simulated: true };
  }

  const replyTo = process.env.SMTP_REPLY_TO || undefined;
  const info = await transport.sendMail({ from, replyTo, to, subject, text, html });
  return info;
}

module.exports = { sendMail };
