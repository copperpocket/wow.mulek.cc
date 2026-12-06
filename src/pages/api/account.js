import nodemailer from 'nodemailer';

// Field limits, mirrored as maxlength on the form in account.astro
const MAX_EMAIL = 254;
const MAX_NOTE = 1000;
const MAX_BODY_LENGTH = 32 * 1024; // the captcha token is a few KB; anything bigger isn't a real submission

// Each IP gets RATE_LIMIT valid requests per RATE_WINDOW_MS. Kept in memory, so it resets when the server restarts.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const attempts = new Map(); // ip -> timestamps of recent requests

// --- Config check, runs once when the server first loads this endpoint ---
const env = {
  SMTP_HOST: import.meta.env.SMTP_HOST,
  SMTP_USER: import.meta.env.SMTP_USER,
  SMTP_PASS: import.meta.env.SMTP_PASS,
  HCAPTCHA_SECRET_KEY: import.meta.env.HCAPTCHA_SECRET_KEY,
};
const missing = Object.keys(env).filter((key) => !env[key]);
if (missing.length) {
  console.error(`[account] Account form is disabled. Missing environment variables: ${missing.join(', ')}`);
}

// Where requests are sent. The SMTP account must be allowed to send as MAIL_FROM.
const MAIL_TO = import.meta.env.ACCOUNT_MAIL_TO || 'info@mulek.cc';
const MAIL_FROM = import.meta.env.ACCOUNT_MAIL_FROM || 'info@mulek.cc';

const port = parseInt(import.meta.env.SMTP_PORT) || 2525;
const transporter = missing.length
  ? null
  : nodemailer.createTransport({
      host: env.SMTP_HOST,
      port,
      secure: port === 465 || port === 8465, // only true for "implicit TLS" ports
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
      requireTLS: true,
      proxy: false,
    });

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ACCOUNT_PATTERN = /^[A-Za-z0-9]{3,16}$/; // AzerothCore account names: letters and numbers, stored in uppercase

const reply = (status, message, headers = {}) =>
  new Response(JSON.stringify({ success: status === 200, message }), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });

// The site runs behind Dokploy's reverse proxy, which appends the real client address
// as the last X-Forwarded-For entry. Earlier entries come from the client and can be faked.
function clientIp(request, clientAddress) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',').pop().trim();
  return clientAddress;
}

// Records this attempt and returns how many seconds to wait if the IP is over the limit
function rateLimited(ip) {
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);

  if (attempts.size > 1000) {
    for (const [key, times] of attempts) {
      if (now - times[times.length - 1] >= RATE_WINDOW_MS) attempts.delete(key);
    }
  }

  if (recent.length >= RATE_LIMIT) {
    attempts.set(ip, recent);
    return Math.ceil((recent[0] + RATE_WINDOW_MS - now) / 1000);
  }
  recent.push(now);
  attempts.set(ip, recent);
  return 0;
}

export const POST = async ({ request, clientAddress }) => {
  if (!transporter) {
    return reply(503, 'Account requests are temporarily unavailable. Please try again later.');
  }

  if (Number(request.headers.get('content-length')) > MAX_BODY_LENGTH) {
    return reply(413, 'That request is too long.');
  }

  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_LENGTH) {
      return reply(413, 'That request is too long.');
    }

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return reply(400, 'Invalid request.');
    }

    const fields = [data?.account, data?.email, data?.note, data?.captcha];
    if (!fields.every((field) => typeof field === 'string')) {
      return reply(400, 'Please fill in all fields.');
    }

    const account = data.account.trim().toUpperCase();
    const needsClient = data.needsClient === true;
    const email = data.email.trim();
    const note = data.note.trim();

    if (!account || !email || !note) {
      return reply(400, 'Please fill in all fields.');
    }
    if (!ACCOUNT_PATTERN.test(account)) {
      return reply(400, 'Account names are 3 to 16 letters or numbers, with no spaces or symbols.');
    }
    if (email.length > MAX_EMAIL || !EMAIL_PATTERN.test(email)) {
      return reply(400, 'Please enter a valid email address.');
    }
    if (note.length > MAX_NOTE) {
      return reply(400, `Please keep your note under ${MAX_NOTE} characters.`);
    }
    if (!data.captcha) {
      return reply(400, 'Please complete the captcha.');
    }

    // Only count requests that pass validation, so typos don't use up a visitor's attempts
    const retryAfter = rateLimited(clientIp(request, clientAddress));
    if (retryAfter) {
      return reply(429, 'Too many requests. Please try again later.', { 'Retry-After': String(retryAfter) });
    }

    // --- hCaptcha verification ---
    const response = await fetch('https://hcaptcha.com/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ response: data.captcha, secret: env.HCAPTCHA_SECRET_KEY }).toString(),
    });
    const verification = await response.json();
    if (!verification.success) {
      console.error('[account] hCaptcha rejected the request. Error codes:', verification['error-codes']);
      return reply(403, 'Captcha verification failed. Please try again.');
    }

    await transporter.sendMail({
      from: MAIL_FROM,
      replyTo: email,
      to: MAIL_TO,
      subject: `Duckcraft account request: ${account}${needsClient ? ' (needs client help)' : ''}`,
      text:
        `Account name: ${account}
` +
        `Email: ${email}
` +
        `Needs help getting the 3.3.5a client: ${needsClient ? 'yes' : 'no'}

` +
        `How they know us:
${note}

` +
        `To create it, run in the worldserver console (pick a password):
` +
        `  account create ${account} <password>
` +
        `  account set addon ${account} 2
` +
        `Then email the login details to ${email}.
` +
        `(If the name is taken, "account create" says so; reply with another.)
`,
    });

    return reply(200, `Thanks! We got your request for ${account} and will email you when your account is ready.`);
  } catch (error) {
    console.error('[account] Failed to send request:', error);
    return reply(500, 'Something went wrong sending your request. Please try again later.');
  }
};
