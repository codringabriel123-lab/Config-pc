# Configurator PC (Cloudflare Pages + Supabase)

1. Supabase: creează un proiect, rulează `backend/schema.sql` în SQL Editor.
2. Authentication: activează providerul Email cu "Confirm email"; verifică să fie activ MFA TOTP.
3. Urcă folderul pe GitHub. Cloudflare > Workers & Pages > Pages > Connect to Git.
   Framework: None, build command: gol, output directory: `frontend`.
4. În Pages > Settings > Variables and Secrets adaugă:
   - SUPABASE_URL
   - SUPABASE_PUBLISHABLE_KEY  (sb_publishable_...)
   - SUPABASE_SECRET_KEY       (sb_secret_..., ca Secret; nu o pune niciodată în cod)
   Apoi fă redeploy.
5. Supabase > Authentication > URL Configuration: Site URL = adresa https://...pages.dev

Local: pune cele 3 variabile în `.dev.vars`, apoi `npx wrangler pages dev frontend`.

Piesele se modifică în `backend/parts.js`. Dacă schimbi funcția check, actualizează și `frontend/compat.js`.

Structură: `frontend/` (interfața), `backend/` (logica și baza de date), `functions/` (legătura cerută de Cloudflare, nu o șterge).
