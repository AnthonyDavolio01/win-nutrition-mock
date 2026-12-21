/* WIN Nutrition — form submissions.
   Forms post to a Formspree endpoint (JSON POST), which emails WIN support.
   Set WIN_FORMS.endpoint to the live Formspree form URL (https://formspree.io/f/XXXXXXX).
   Until it is set, forms fall back to a mailto link so nothing is silently lost. */

export const WIN_FORMS = {
  endpoint: "" /* set at go-live: e.g. "https://formspree.io/f/XXXXXXXX" */
};

export function submitForm(form, data) {
  if (!WIN_FORMS.endpoint) {
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = "mailto:support@media.win?subject=" + encodeURIComponent("WIN Nutrition website") + "&body=" + encodeURIComponent(body);
    return Promise.resolve({ ok: true, mailto: true });
  }
  return fetch(WIN_FORMS.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(data)
  }).then((r) => ({ ok: r.ok })).catch(() => ({ ok: false }));
}
