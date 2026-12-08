/**
 * Contact form delivery.
 *
 * GitHub Pages only serves static files, so the message is posted from the
 * browser to a form service that forwards it to the owner's inbox. The service
 * is chosen in `profile.contact` (src/data/profile.js).
 *
 * Providers:
 *  - "formsubmit" (default) https://formsubmit.co/ajax/<email>
 *      No key and no account. The first message sends a one time activation
 *      email to the owner; after that link is opened, messages arrive.
 *  - "formspree"  https://formspree.io/f/<formId>   (endpoint is the config URL)
 *  - "formsubmit" https://formsubmit.co/ajax/<email>
 *      No key, but it needs a one time activation and it hung on every request
 *      during testing (25 s, no answer), so do not use it as the default.
 *
 * The body is sent form-encoded, which the browser can post without a CORS
 * preflight. A 12 second timeout (20 for FormSubmit, which answered in about
 * 8 seconds in testing) means a silent service cannot leave the button
 * spinning forever.
 *
 * Returns { ok: true } or { ok: false, message } and never throws.
 */
import { profile } from "../data/profile.js";

const FORMSUBMIT_BASE = "https://formsubmit.co/ajax";
const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 12000;
const FORMSUBMIT_TIMEOUT_MS = 20000;

// FormSubmit is the slowest of the three, so it gets more room to answer.
const timeoutFor = (provider) => (provider === "formsubmit" ? FORMSUBMIT_TIMEOUT_MS : TIMEOUT_MS);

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

  const body = new URLSearchParams(
    Object.entries(payload).map(([key, value]) => [key, String(value ?? "")]),
  );
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutFor(provider));

  try {
    const response = await fetch(url, {
      method: "POST",
      // Form encoded is a CORS safe request type, so no preflight round trip.
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body,
      signal: controller.signal,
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
  } catch (error) {
    if (error?.name === "AbortError") {
      return { ok: false, message: "The form service did not answer in time." };
    }
    return { ok: false, message: "Check your connection and try again." };
  } finally {
    clearTimeout(timer);
  }
}
