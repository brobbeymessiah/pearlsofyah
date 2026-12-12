Free Skill Training Registration  React + TypeScript + Vite

Requires Node.js 22.18 or newer.
Install: npm install
Check and build: npm run build

GOOGLE SHEETS SETUP (one time)
1. Create a blank Google Sheet in your own Google account. Keep its sharing Restricted.
2. In the Sheet, open Extensions > Apps Script. Replace the starter code with
   google-sheets/Code.gs from this project and save.
3. Select setup and click Run. Approve Google's authorization request.
   This creates the Registrations tab with registration time, full name, phone
   number, town/area, and a hidden submission ID used to prevent retry duplicates.
4. In Apps Script, open Project Settings > Script properties. Copy the generated
   REGISTRATION_SECRET. Keep it private; do not paste it into frontend code.
5. Select Deploy > New deployment > Web app. Set Execute as to Me and
   Who has access to Anyone. Deploy and copy the web app URL ending in /exec.
   The Sheet stays private. The endpoint accepts writes only with the secret;
   it does not offer a way to read registrations.
6. In a terminal in this project, set the Cloudflare Worker secrets:
   npx wrangler secret put GOOGLE_SHEETS_WEBHOOK_URL
   Paste the /exec URL at the prompt.
   npx wrangler secret put REGISTRATION_SECRET
   Paste the secret from step 4 at the prompt.
7. Run npm run build, then npx wrangler deploy.
8. Submit one registration on the deployed site and verify that the confirmation
   appears and exactly one row is added to the Registrations tab.

LOCAL DEVELOPMENT
Create .dev.vars using .dev.vars.example and fill in the same two values.
Run npm run build, then npx wrangler dev --port 8787 in one terminal.
Run npm run dev in another terminal and open http://127.0.0.1:3000.
Vite forwards /api requests to the local Worker. Real configured Sheets receive
local submissions too, so use a separate test Sheet if needed.
For a production-style local preview, open http://127.0.0.1:8787 instead.
npm run preview only serves static files and does not run the registration API.

Implementation references:
https://developers.google.com/apps-script/guides/web
https://developers.google.com/apps-script/guides/content
https://developers.cloudflare.com/workers/static-assets/binding/
