# shrawanmehta.com
## Publish
Upload the contents of this folder to the repository root (keep CNAME), then Settings > Pages > Deploy from branch.
## Turn on login
1. Create a Supabase project. Put URL and anon key in js/auth-config.js.
2. Authentication > URL configuration: add https://www.shrawanmehta.com/account.html
3. Email templates > Confirm signup: include {{ .Token }} so users receive a code.
4. Phone provider: enable and connect an SMS service (e.g. Twilio; SMS costs money).
5. Storage: create a PRIVATE bucket "materials", upload protected files, and add a SELECT policy for the authenticated role on that bucket.
## Before going live
- Files in documents/ are public to anyone. Move members-only files to the bucket and delete them here (also from Git history).
- Add documents/CV.pdf: the "Download CV" button points to it and the file is missing.
- A login stores personal data: add a privacy notice and Impressum (GDPR / German law).
- New page text is translated into German only; add other languages in js/lang.js.
