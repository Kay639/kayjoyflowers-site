import { config } from "./config.js";

const byId = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const sources = ["facebook", "instagram", "tiktok", "youtube", "threads"];
const rawSource = params.get("utm_source");
const rawContent = params.get("utm_content");
const campaignOk = (params.get("utm_medium") === "organic" && params.get("utm_campaign") === "wb_xmas26"
    && /^wb_r(0[1-9]|1[0-5])$/.test(rawContent ?? ""))
  || (params.get("utm_medium") === "organic_social" && params.get("utm_campaign") === "wb_christmas_2026"
    && /^(reel0[1-3]|story0[1-3]|carousel01)$/.test(rawContent ?? ""));
const tagged = sources.includes(rawSource) && campaignOk;
const placement = tagged ? { source: rawSource, content: rawContent } : {};
const visit = crypto.randomUUID();

async function submit(action, data = {}) {
  const response = await fetch(config.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...data }),
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: action === "event",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Request failed");
}

function track(event) {
  if (config.tracking) submit("event", { event, visit, ...placement }).catch(() => {});
}

function enable(section, link, enabled) {
  byId(section).hidden = !enabled;
  byId(link).hidden = !enabled;
}

function bindSubmission(button, status, submitToServer, success, onSuccess = () => {}) {
  return async () => {
    button.disabled = true;
    status.textContent = "One moment…";
    try {
      await submitToServer();
      status.textContent = success;
      onSuccess();
    } catch {
      status.textContent = "We couldn’t complete that request. Please try again.";
    } finally {
      button.disabled = false;
    }
  };
}

byId("details-link").hidden = config.notifications || config.museum;
enable("notify", "notify-link", config.notifications);
enable("museum", "museum-link", config.museum);
const unsubscribeToken = new URLSearchParams(location.hash.slice(1)).get("unsubscribe");
if (unsubscribeToken && /^[a-f0-9]{64}$/.test(unsubscribeToken)) {
  document.querySelectorAll("main > :not(#unsubscribe)").forEach((element) => { element.hidden = true; });
  byId("unsubscribe").hidden = false;
  byId("unsubscribe-button").addEventListener("click", bindSubmission(
    byId("unsubscribe-button"), byId("unsubscribe-status"),
    () => submit("unsubscribe", { token: unsubscribeToken }),
    "You’re unsubscribed from the Wonder Box launch email.",
    () => history.replaceState(null, "", location.pathname),
  ));
} else {
  track("visit");
  const key = byId("key");
  key.addEventListener("click", async () => {
    if (!config.museum || !byId("adventure").hidden) return;
    key.disabled = true;
    try {
      const response = await fetch("./museum-copy.txt", { signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error("Museum copy unavailable");
      byId("museum-copy").innerHTML = await response.text();
      byId("adventure").hidden = false;
      key.setAttribute("aria-expanded", "true");
      byId("museum-status").textContent = "";
      byId("invitation").focus();
      track("key_turn");
    } catch {
      byId("museum-status").textContent = "The museum couldn’t open. Please try again.";
    } finally {
      key.disabled = false;
    }
  });
  byId("played").addEventListener("click", () => {
    if (!config.museum || byId("adventure").hidden) return;
    byId("played").disabled = true;
    byId("played-status").textContent = "Thank you for playing.";
    track("played");
  });
  const form = byId("signup");
  const submitSignup = bindSubmission(
    form.querySelector("button"), byId("signup-status"),
    () => submit("subscribe", { email: byId("email").value.trim(), consent: "launch-v1", ...placement }),
    "If this address is eligible, we’ll email you when Wonder Box opens.",
    () => form.reset(),
  );
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (config.notifications) submitSignup();
  });
}
