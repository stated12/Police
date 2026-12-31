# Private Police Learning Academy

Next.js 15 + Supabase + Razorpay. 100 courses, 20 lessons each, 8-question final assessment, verifiable certificates.

## Setup
1. **Supabase**: create a project. SQL Editor > paste `supabase/schema.sql` > Run.
2. Copy `.env.example` to `.env.local` and fill it in (Supabase: Project Settings > API).
3. `npm install`, then `npm run seed` (loads the 100 courses), then `npm run dev`.
4. **Auth**: Supabase > Authentication > URL Configuration: set Site URL and add `https://YOUR-DOMAIN/auth/callback` (and the localhost one) as redirect URLs. Enable Google under Providers, or remove that button. Set up your own SMTP before launch; the built-in email sender is heavily rate limited.
5. **Razorpay**: put *test* keys in env. Add a webhook to `https://YOUR-DOMAIN/api/webhook` with events `order.paid` and `refund.processed`, using the same secret as `RAZORPAY_WEBHOOK_SECRET`. Turn on automatic payment capture. Switch to live keys after KYC.
6. **Vercel**: push to GitHub, import, add the same env variables, deploy.

## Admin
Supabase > Authentication > Users > Add user (tick Auto Confirm). Set `ADMIN_EMAILS` to that email in Vercel and redeploy. Sign in at `/login`, open `/admin`, tap **Load courses**. The page also shows paid orders, revenue, certificates and enquiries.

## Before launch
- Fill the `REPLACE` values in `lib/site.js`. Razorpay reviews contact, terms, privacy, refund and delivery pages.
- Lead Mentor: save his own scanned signature (transparent PNG) as `public/mentor-signature.png`. Until then certificates show a blank signing line above his name. Add verified credentials in `app/mentor/page.js`.
- Have a subject expert review the course content. It was AI-written and has not been legally or professionally reviewed.
- Have a lawyer check the academy name and the legal pages.
- Do **not** use the State Emblem (Ashoka lions) from the launch poster, on the site or in ads. Private bodies may not use it (State Emblem of India (Prohibition of Improper Use) Act, 2005). Also avoid police-style insignia that suggest a government body.

## Test checklist
Sign in > enrol a free course > complete all 20 lessons > exam > certificate > check it at `/verify` > buy a paid course with test keys > refund it and confirm access ends.

## Hosting costs
- Vercel's terms limit the free Hobby plan to personal or non-commercial use (https://vercel.com/legal/terms). A paid academy needs **Pro** (about US$20 per developer seat per month plus tax).
- Supabase Free: 500 MB database, and projects pause after 1 week of inactivity (https://supabase.com/pricing).

## Monetization
Built in:
1. Single course sales (₹499 to ₹1,499)
2. Category bundles (₹2,999)
3. All-access annual pass (₹4,999, no auto-renewal)
4. Free courses (one per category) as lead magnets
5. Enquiry form for group, workshop, mentorship and sponsorship leads

Sell now with no new code (invoice or Razorpay Payment Links):

6. Institute and security-agency group licences
7. On-site and weekend workshops
8. Live online batches
9. One-to-one or small-group mentorship with the Lead Mentor
10. Corporate safety training (security, crisis, women's safety at work)
11. Disclosed sponsorships of webinars

Later, needs building or partners:

12. Monthly subscription (Razorpay Subscriptions)
13. Coupons and referral or affiliate commissions
14. Mock test series and printable study packs
15. Printed, couriered certificate for a fee
16. Paid webinars and events
17. White-label portal for institutes
18. E-books and a study-material store
19. Hindi, Gujarati or Marathi editions

Skip: paid "job guarantees", "government recognised" claims, or anything implying police recruitment. Check GST registration and invoicing with an accountant.

Prices are suggestions; change them in `lib/site.js` (pass, bundle) and `content/*.json` (courses, then re-run the seed).
