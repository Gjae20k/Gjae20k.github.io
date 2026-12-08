/**
 * Contact form delivery.
 *
 * GitHub Pages only serves static files, so the message is posted from the
 * browser to a form service that forwards it to the owner's inbox. The service
 * is chosen in `profile.contact` (src/data/profile.js).
 *
 * Providers:
 *  - "formsubmit" (default) https://formsubmit.co/ajax/<email>
 *      No account and no key. The first submission sends an activation email
 *      to the owner; messages are delivered after that link is clicked.
 *  - "web3forms"  https://api.web3forms.com/submit   (needs `accessKey`)
 *  - "formspree"  https://formspree.io/f/<formId>    (endpoint is the config URL)
 *
 * Returns { ok: true } or { ok: false, message } and never throws.
 */
import { profile } from "../data/profile.js";

const FORMSUBMIT_BASE = "https://formsubmit.co/ajax";
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

const fallback = "The form could not send your message.";

function readBody(raw) {
  if (!raw) return "";
  try {
    const data = JSON.parse(raw);
    return data.message || data.error || "";
  } catch {
    return "";
  }
}

export function contactProvider() {
  return profile.contact?.provider || "formsubmit";
}

export function contactIsConfigured() {
  const config = profile.contact || {};
  if (config.endpoint) return true;
  if (contactProvider() === "web3forms") return Boolean(config.accessKey);
  return true;
}

export async function sendContactMessage({ name, email, subject, message }) {
  const config = profile.contact || {};
  const provider = contactProvider();
  const heading = subject || `Portfolio enquiry from ${name}`;
  const form = { name, email, subject: heading, message };

  let url = config.endpoint || "";
  let payload;

  if (provider === "web3forms") {
    if (!config.accessKey) {
      return { ok: false, message: "The Web3Forms access key is missing in src/data/profile.js." };
    }
    url = url || WEB3FORMS_URL;
    payload = {
      access_key: config.accessKey,
      subject: heading,
      from_name: name,
      name,
      email,
      replyto: email,
      message,
    };
  } else if (provider === "formspree") {
    if (!url) return { ok: false, message: "The Formspree endpoint is missing in src/data/profile.js." };
    payload = { ...form, _replyto: email };
  } else {
    url = url || `${FORMSUBMIT_BASE}/${profile.email}`;
    payload = {
      ...form,
      _replyto: email,
      _subject: heading,
      _template: "table",
      _captcha: "false",
      _honey: "",
    };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const raw = await response.text();

    if (!response.ok) {
      return { ok: false, message: readBody(raw) || `The service answered with status ${response.status}.` };
    }

    if (provider === "web3forms") {
      try {
        if (JSON.parse(raw).success === false) {
          return { ok: false, message: readBody(raw) || fallback };
        }
      } catch {
        /* non JSON success body is fine */
      }
    }

    return { ok: true };
  } catch {
    return { ok: false, message: "Check your connection and try again." };
  }
}
