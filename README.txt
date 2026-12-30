JARVIS ASSISTANT — PHASE 1
===========================

Files
-----
- worker.js: Complete Cloudflare Worker. It serves the JARVIS web interface and
  a basic /api/chat endpoint.
- wrangler.jsonc: Example Wrangler configuration for deploying the Worker.

What this phase includes
------------------------
- Mobile-friendly JARVIS interface
- Text chat with a few basic local responses (hello, identity, date, time, help)
- Browser speech recognition where supported
- Spoken responses using browser text-to-speech

Important
---------
This is a starter project, not a full AI assistant yet. It does not include an
AI model connection, persistent memory, or unrestricted phone control. Those
features need additional services, permissions, and configuration.

Cloudflare dashboard
--------------------
If you are editing the Worker already created in the Cloudflare dashboard:
1. Open the Worker and choose Edit code.
2. Open worker.js, select all existing code, and replace it with the contents
   of this project's worker.js.
3. Save/deploy using the dashboard's Deploy button.

The dashboard's "Upload static files" option is for static site assets; it is
not the same as importing this Worker source ZIP. If you use that option, the
Worker backend will not be deployed from this ZIP.

Command-line deployment (optional)
----------------------------------
With Node.js and Wrangler installed:
  npx wrangler deploy

Do not share API tokens or account secrets in chat or inside public source files.
