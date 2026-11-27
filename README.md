# LifeGen PM

Weekly service task app for LifeGen program managers. Replaces the Basecamp to-do lists.
Stack: Supabase (free) + GitHub Pages (free).

## Setup (about 10 minutes)

1. **Supabase:** create a free project at supabase.com (region: Singapore).
2. **Database:** SQL Editor > New query > paste all of `schema.sql` > Run.
3. **Your login:** Authentication > Users > Add user > your email + password, tick Auto Confirm.
   The first account becomes admin automatically.
4. **Turn off public sign-ups:** Authentication > Sign In / Providers > untick "Allow new users to sign up".
   You add PMs yourself in step 3.
5. **Keys:** Project Settings > API. You need two values from there:
   - **Project URL:** looks like `https://abcdefghijkl.supabase.co`. It may sit under Settings > Data API instead.
   - **anon public key:** a long string starting with `eyJ...`. If the page shows tabs, open **Legacy API Keys** and copy the one labelled `anon` `public`.
     If you only see the newer keys, use the **publishable** key (starts with `sb_publishable_`).

   Open `index.html` in any text editor (or edit it directly on GitHub). Near the top of the `<script>`, find these two lines:
   ```js
   const SUPABASE_URL = 'PASTE_PROJECT_URL';
   const SUPABASE_ANON_KEY = 'PASTE_ANON_KEY';
   ```
   Replace the text inside the quotes with your values, keeping the quotes:
   ```js
   const SUPABASE_URL = 'https://abcdefghijkl.supabase.co';
   const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6...';
   ```
   **Safe to publish:** the anon key only lets someone talk to your project. They still need a PM login to see or change anything, because every table has row level security, and anyone without a login gets nothing back.
   **Never paste the `service_role` or `secret` key here.** That key bypasses all security, and anyone viewing your page source could read it.
6. **Host on GitHub Pages:**
   - On github.com, create a new repo (e.g. `lifegen-pm`). It must be **Public** for free Pages.
   - Open **Add file > Upload files** and upload `index.html` and `README.md`.
   - Then open **Add file > Create new file**, name it `.github/workflows/keepalive.yml`, and paste in that file's contents. Hidden folders often get skipped by drag-and-drop.
   - In the repo, go to **Settings > Pages**. Under Source, pick **Deploy from a branch**, choose branch `main` and folder `/ (root)`, then click **Save**.
   - Wait 1–2 minutes and refresh that page. Your link appears at the top. It looks like `https://weihan-lee.github.io/lifegen-pm/`, with your GitHub username and repo name.
7. **Password reset links:** back in Supabase, go to **Authentication > URL Configuration**.
   - Set **Site URL** to the link from step 6, including the trailing `/`.
   - Under **Redirect URLs**, click **Add URL** and add the same link.
   - Without this, "Email me a reset link" sends people to the wrong page.
8. **Keep awake:** repo Settings > Secrets and variables > Actions > add `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
   The daily workflow stops Supabase pausing the project after 7 quiet days.

## Weekly use

- Admin > Services > Create service (tick Holy Communion when needed).
- Team > set who's on each role. Roles carry over from last week automatically.
- PMs open My tasks and tick as they go. Everyone sees ticks live.

Templates, people and library are edited under Admin.
