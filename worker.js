export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat" && request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch {
        return Response.json({ error: "Send valid JSON." }, { status: 400 });
      }

      const message = String(body.message || "").trim();
      if (!message) {
        return Response.json({ reply: "I'm listening. What would you like help with?" });
      }

      const text = message.toLowerCase();
      let reply = "I'm listening. I can respond to basic commands so far. My AI connection will be added in the next phase.";

      if (/\b(hello|hi|hey)\b/.test(text)) {
        reply = "Hello! JARVIS systems are online. How may I assist you?";
      } else if (text.includes("your name") || text.includes("who are you")) {
        reply = "I am JARVIS, your personal digital assistant.";
      } else if (text.includes("time")) {
        reply = "The current server time is " + new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Nairobi" }) + " in the East Africa time zone.";
      } else if (text.includes("date")) {
        reply = "Today's date is " + new Date().toLocaleDateString("en-GB", { timeZone: "Africa/Nairobi", dateStyle: "full" }) + ".";
      } else if (text.includes("help")) {
        reply = "You can say hello, ask who I am, or ask for the time or date. More capabilities will be added soon.";
      }

      return Response.json({ reply });
    }

    return new Response(page, {
      headers: { "Content-Type": "text/html; charset=UTF-8" }
    });
  }
};

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#07111f">
<title>JARVIS | Personal Assistant</title>
<style>
:root{color-scheme:dark;font-family:Arial,sans-serif}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:radial-gradient(circle at 50% 30%,#123452 0,#07111f 48%,#03070d 100%);color:#eaf6ff;display:grid;place-items:center;padding:20px}
main{width:min(100%,620px);text-align:center;padding:28px 20px;border:1px solid #1b5572;border-radius:24px;background:#071522eF;box-shadow:0 0 45px #008cc522}
h1{letter-spacing:.24em;color:#6cddff;margin:4px 0 8px;font-size:clamp(25px,7vw,38px)}
.status{color:#72e8b7;font-size:12px;letter-spacing:.12em}
.orb{width:155px;height:155px;margin:38px auto 26px;border-radius:50%;display:grid;place-items:center;font-size:42px;color:#a7efff;border:2px solid #43cfff;box-shadow:0 0 22px #00aaff,inset 0 0 28px #007bb8;background:radial-gradient(circle,#164a68,#071522 70%)}
.orb.active{animation:pulse 1s infinite}
@keyframes pulse{50%{box-shadow:0 0 55px #00bfff,inset 0 0 42px #008cff}}
#reply{min-height:58px;line-height:1.6;color:#d2eaff}
.controls{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin-top:14px}
input{width:100%;padding:15px;border-radius:12px;border:1px solid #285a76;background:#0d2032;color:#fff;font-size:16px;outline:none}
button{border:0;border-radius:11px;padding:13px 18px;background:#087fae;color:white;font-weight:700;font-size:14px}
button.secondary{background:#17405b}
button:active{filter:brightness(1.25)}
.note{margin-top:28px;color:#7e9aaf;font-size:12px}
</style>
</head>
<body>
<main>
  <h1>J.A.R.V.I.S</h1>
  <div class="status">● SYSTEM ONLINE</div>
  <div class="orb" id="orb">J</div>
  <h2>Personal AI Assistant</h2>
  <p id="reply" aria-live="polite">Hello. I am JARVIS. How may I assist you?</p>
  <form id="chatForm">
    <input id="message" autocomplete="off" placeholder="Type a message or command..." aria-label="Message">
    <div class="controls">
      <button type="submit">SEND</button>
      <button class="secondary" type="button" id="mic">🎙 SPEAK</button>
      <button class="secondary" type="button" id="repeat">🔊 REPEAT</button>
    </div>
  </form>
  <div class="note">JARVIS PERSONAL INTELLIGENCE SYSTEM · PHASE 1</div>
</main>
<script>
const form = document.getElementById("chatForm");
const input = document.getElementById("message");
const replyBox = document.getElementById("reply");
const orb = document.getElementById("orb");
let lastReply = "Hello. I am JARVIS. How may I assist you?";

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 1;
  window.speechSynthesis.speak(utterance);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  replyBox.textContent = "Processing...";
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });
    if (!response.ok) throw new Error("Request failed");
    const data = await response.json();
    lastReply = data.reply || "I couldn't prepare a response.";
    replyBox.textContent = lastReply;
    speak(lastReply);
  } catch (error) {
    replyBox.textContent = "I couldn't connect to the JARVIS service. Please try again.";
  }
  input.value = "";
});

document.getElementById("repeat").addEventListener("click", () => speak(lastReply));

document.getElementById("mic").addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    replyBox.textContent = "Speech recognition is not available in this browser. You can still type your message.";
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.onstart = () => {
    orb.classList.add("active");
    replyBox.textContent = "I'm listening...";
  };
  recognition.onresult = (event) => {
    input.value = event.results[0][0].transcript;
    form.requestSubmit();
  };
  recognition.onerror = () => {
    replyBox.textContent = "I couldn't hear that. Please try again or type your message.";
  };
  recognition.onend = () => orb.classList.remove("active");
  recognition.start();
});
</script>
</body>
</html>`;
