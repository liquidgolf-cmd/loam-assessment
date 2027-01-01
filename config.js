// ─────────────────────────────────────────────────────────────
// LOAM STRATEGY — SITE CONFIGURATION
// This file ships to every visitor's browser, so it powers the
// payment button, booking link, and email notifications for ALL
// clients (not just this device). Edit the values below, push to
// GitHub, and Vercel deploys the change automatically.
//
// Anything left as an empty string '' is treated as "not set up
// yet" and the site falls back gracefully (e.g. an email-Mike
// button instead of a broken Stripe link).
//
// NOTE: The EmailJS public key is designed to be public — it can
// only send the templates you created, to the address you set in
// the template. Never put your Stripe secret key or Anthropic
// API key in this file.
// ─────────────────────────────────────────────────────────────

window.LOAM_CONFIG = {

  // Stripe Payment Link for the $500 session.
  // Create at: https://dashboard.stripe.com/payment-links
  // Example: 'https://buy.stripe.com/xxxxxxxxxxxx'
  STRIPE_LINK: '',

  // Calendly booking page for the 60-minute session.
  // Example: 'https://calendly.com/mike-loamstrategy/homerun-session'
  // Also set this URL as the Stripe Payment Link's after-payment
  // redirect so paying flows straight into booking.
  CALENDLY_LINK: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3sa-LCDmgRG7i7A9PM8T9MHZVD1hLNSwpPQilB3_FVN9zmhQ85-phLbHMkew7__aeXNHZmQeZe',

  // Amazon page for the book, Home by Six. While this is blank the homepage
  // says "Coming soon to Amazon". Paste the link and it becomes a button.
  // Example: 'https://www.amazon.com/dp/XXXXXXXXXX'
  BOOK_LINK: '',

  // Amazon page for the second book, Open House. Works the same way.
  OPEN_HOUSE_LINK: '',

  // Stripe Payment Link for the $97 HomeRun App. While this is blank,
  // homerun.html says the app is free for a limited time. Don't fill it in until the app
  // itself checks for payment, or buyers pay for something that's open to all.
  HOMERUN_LINK: '',

  // Where admin notifications go.
  MIKE_EMAIL: 'loamstrategy@gmail.com',

  // The only two places a client sees a person's name. Everything else
  // on the site speaks as "we" / Loam Strategy. Change these if someone
  // else runs sessions or answers quiz opt-ins. Leave one blank ('') and
  // the site says "a Loam strategist" or "The Loam Strategy team" instead.
  SESSION_LEAD:    'Mike',   // who runs the 60-minute session
  QUIZ_REPLY_FROM: 'Mike',   // who signs the reply to a free quiz opt-in

  // EmailJS credentials — create free account at https://emailjs.com
  // (200 emails/month free). See SETUP.md for the template to create.
  EMAILJS: {
    serviceId:  'service_z1hokmh',
    templateId: 'template_8bn6q0c',
    publicKey:  '-7XafDIbYHPjmCWUX'
  },

  // Temporary promo banner (homepage top bar + assessment intro callout).
  // To take the offer down: set enabled to false and push — or just ask
  // Claude to "turn off the promo." There is no automatic counter (a static
  // site can't count visitors across devices), so count the completions
  // from your notification emails and switch this off when you hit 5.
  PROMO: {
    enabled: true,
    text:    'Launch offer: the first 5 people to complete the full Assessment get it free. Normally $500.',
    ctaText: 'Claim your spot'   // button label on the homepage bar
  }
};

// ─────────────────────────────────────────────────────────────
// No need to edit below. Turns the names above into page text:
// any element with data-lead or data-reply-from gets the name.
// ─────────────────────────────────────────────────────────────
window.LOAM_PEOPLE = (function () {
  var c = window.LOAM_CONFIG || {};
  var lead = (c.SESSION_LEAD || '').trim();
  var reply = (c.QUIZ_REPLY_FROM || '').trim();
  return {
    lead:      lead  || 'a Loam strategist',
    replyFrom: reply || 'The Loam Strategy team'
  };
})();
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-lead]').forEach(function (el) { el.textContent = window.LOAM_PEOPLE.lead; });
  document.querySelectorAll('[data-reply-from]').forEach(function (el) { el.textContent = window.LOAM_PEOPLE.replyFrom; });
});
