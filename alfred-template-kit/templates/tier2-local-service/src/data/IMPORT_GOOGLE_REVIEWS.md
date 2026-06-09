# How to add Google reviews to the site

Google does not let websites pull live reviews automatically without a paid API setup. The easiest approach is to **copy your real reviews into one file** — then the home page displays them.

## Fastest: paste in Cursor chat

Send a message like:

> Here are our Google reviews. Add them to the site.

Then paste each review like this (copy from Google Maps):

```
Sarah M. — 5 stars — 2 weeks ago
"The team was so friendly and {{PROVIDER}} explained everything clearly."

James T. — 5 stars — 1 month ago
"Best dental experience we've had in OKC."
```

We will add them to `src/data/google-reviews.json` for you.

---

## DIY: edit the JSON file yourself

1. Open **`src/data/google-reviews.json`**
2. Copy the structure from **`google-reviews.template.json`**
3. For each Google review, add an object:

| Field | What to put |
|-------|-------------|
| `id` | Any unique id, e.g. `"review-12"` |
| `author` | Name as shown on Google (first name + last initial is fine) |
| `rating` | Usually `5` |
| `text` | Full review text in quotes |
| `relativeDate` | e.g. `"3 months ago"` (optional) |

4. Set **`totalReviewCount`** to your total on Google (e.g. `127`)
5. Set **`profileUrl`** to your Google Maps review link (see below)
6. Save — run `npm run dev` to preview

---

## Getting your Google Maps review link

1. Open [Google Maps](https://maps.google.com) and search **{{BUSINESS_NAME}}**
2. Click your business → **Reviews**
3. Click **Write a review** or **Share** — copy the business URL from the browser  
   Or: Google Business Profile → **Ask for reviews** → copy the short link

Paste that URL into `profileUrl` in the JSON file.

---

## Copying many reviews from Google

1. On Maps, open **Reviews** and scroll through
2. Copy author, stars, date, and text for each review you want on the site (start with **8–12** of your best / most recent)
3. You do not need every review on the website — a strong sample plus “127+ reviews on Google” works well

**Tip:** Pick reviews that mention {{PROVIDER}}, friendly staff, or specific services (cleanings, implants, etc.).

---

## Optional later: live Google widget

If you want reviews that update automatically, you can embed a third-party widget (Elfsight, EmbedSocial, etc.) or use Google Places API (requires billing + API key). The JSON approach is free, fast, and great for SEO.
