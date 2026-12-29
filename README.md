# Tasklane

A simple task manager for projects and client work, inspired by Asana.

- Projects and tasks with assignee, due date, status, priority, a notes box and subtasks (each subtask can have its own note too)
- List and Board views (drag cards between columns)
- "My tasks" view of everything assigned to you
- Reusable project templates
- Site reviews: a health dashboard for every client website (team only, see below)
- A request form you can embed on a website, plus notifications and an API key (preview)

Each business (IO Web and Website Ninja) has its own workspace with separate projects, tasks and templates; switch between them at the top of the menu. Tasks are stored in Supabase and shared by everyone on the team, with live updates.

## Files

- `index.html`, `styles.css`, `app.js`: the app, served by GitHub Pages
- `supabase/setup.sql`: run once in the Supabase SQL Editor to create everything for a new setup
- `supabase/002-…` to `005-…`: updates for a database created by an earlier version (run each once, in order)

## Adding a teammate

In Supabase, go to Authentication, then Users, then Add user, then Create new user. Enter their email and a password, and tick "Auto Confirm User". Send them the link and their password.

Live site: https://donnaninja.github.io/tasklane/

## Email alerts

When someone assigns you a task, or creates a project with you as the owner, Tasklane emails you. Emails are sent by [Resend](https://resend.com) (free for up to 3,000 emails a month).

1. Create a Resend account, add and verify a sending domain, and create an API key.
2. In the Supabase SQL Editor, run `supabase/004-email-alerts.sql`, then run this with your own values:

```sql
select vault.create_secret('re_YOUR_KEY', 'resend_api_key');
select vault.create_secret('Tasklane <tasks@your-verified-domain.com>', 'tasklane_from');
```

To change a value later, use `vault.update_secret` with the secret's id from `vault.secrets`. Each person can turn their own alerts off under Edit my profile.

## Site reviews

The Site reviews page tracks the end-of-year health check of every client website, in each business's workspace.

- One row per client site, with its code, URL, an SEO client tag and eight checks: Security, Functionality, Analytics, Plugins (with plugin count), SEO review, Backups, Site speed, and Footer and legal. Each check is ✅ Good, ⚠️ Needs work, ❌ Problem, ➖ Not needed for this site, or ⏳ Not checked yet.
- Click a site to fill in its checklist, who reviewed it and when, notes, open SEO issues, and domain, hosting and SSL renewal dates. Dates due within 30 days are highlighted.
- Each checklist item (Security, Functionality and so on) has its own notes box. Notes save when you click away, and a small dot on the dashboard icon shows a check has a note (hover to read it).
- Non-SEO clients are flagged as an upsell opportunity when their SEO review is ⚠️ or ❌ or they have open SEO issues. You can also flag one by hand.
- The summary at the top shows totals, sites with problems, upcoming renewals, SEO issues to fix, upsell opportunities and overall progress.
- When a check is ⚠️ or ❌, Create task adds a task linked to that site and check, assigned to the site's reviewer (or you), with an empty note for you to fill in. It shows on the site and in My tasks.
- Sites are grouped into weekly and quarterly reviews. Filter by status, SEO or non-SEO client, review schedule and reviewer.

To switch it on for an existing setup, run `supabase/005-site-reviews.sql` once in the Supabase SQL Editor. It adds our 29 websites, split into 11 reviewed weekly and 18 reviewed quarterly, to IO Web, with MOS, SEA, MAY and MFIMX marked as SEO clients. Codes other than MOS, SEA, MAY, MFIMX and EBO are suggestions you can change. Running it again only adds sites whose code isn't there yet.
