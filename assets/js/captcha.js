// Captcha sederhana (matematika) + honeypot, tanpa layanan eksternal
const store = new WeakMap();

export function addCaptcha(form) {
  if (!form || form.querySelector(".captcha-wrap")) return;
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const expected = a + b;
  const wrap = document.createElement("div");
  wrap.className = "full field captcha-wrap";
  wrap.style.cssText = "margin-top:12px;padding:12px;border:1px dashed var(--line);border-radius:8px";
  wrap.innerHTML = `
    <label style="display:block;font-size:13px;font-weight:600;margin-bottom:4px">Verifikasi keamanan: Berapa ${a} + ${b}?</label>
    <input class="input" name="captcha_answer" type="number" inputmode="numeric" required style="max-width:160px" autocomplete="off">
    <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">`;
  form.appendChild(wrap);
  store.set(form, expected);
}

export function checkCaptcha(form) {
  if (!form) return false;
  const honeypot = form.querySelector('input[name="website"]');
  if (honeypot && honeypot.value.trim() !== "") return false;
  const answer = (form.querySelector('input[name="captcha_answer"]')?.value || "").trim();
  if (answer === "") return false;
  return Number(answer) === Number(store.get(form));
}
