# Adversarial Review

Have a physics claim you want someone to try to break? Choose **Request Adversarial LLM Review** from the post menu. The app uses AI to look for holes in the math and ask what evidence would make or break the claim. It posts the critique in the thread so everyone can discuss it.

The app can review the post on its own or include a linked manuscript if it can open the PDF.

Reviews are off until a mod enables them. Mods can limit requests to a particular post flair and choose whether to pin or lock the bot's reply.

## Fetch Domains

The app's [declared HTTP fetch domains](https://developers.reddit.com/docs/capabilities/server/http-fetch-policy#documentation-requirements) are:

- `eimdgqymjwfljtapnuyl.supabase.co` — Queues requested reviews and polls for results. The operator's backend receives the post ID, subreddit name, post title and body, and any selected manuscript URL. With remote logging configured, operational logs can also be sent to this domain.
- `generativelanguage.googleapis.com` — Google Gemini processes review requests, including post text or linked manuscript content. The current implementation calls Gemini from the Supabase `process-review` worker, not directly from Devvit; the domain is still declared in the app manifest.

Built by AllHailSeizure.

[Terms of Service](https://allhailseizure.github.io/adversarial-review/terms/) · [Privacy Policy](https://allhailseizure.github.io/adversarial-review/privacy/)
