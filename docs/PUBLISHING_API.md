# The Daily Staff — Bilingual Publishing & Media API Specification

Backed by **MongoDB + Mongoose** (`Article` and `Media` collections) inside Next.js App Router (`src/app/api/*`).

---

## 1. API Endpoints (Staging + Production Base URLs)

Configure base URLs via `NEXT_PUBLIC_STAGING_URL` and `NEXT_PUBLIC_SITE_URL`:

- **Staging Base URL**: value of `NEXT_PUBLIC_STAGING_URL` (local dev/staging: `http://localhost:3005`)
- **Production Base URL**: value of `NEXT_PUBLIC_SITE_URL` (set on deployment)

| Action | Method & Path | Notes |
| --- | --- | --- |
| **Create article** | `POST /api/articles` | Creates a bilingual article in MongoDB; rejects duplicate `external_id` with `409 Conflict` |
| **Update article (full)** | `PUT /api/articles/{id}` | Accepts MongoDB `_id` or `external_id` as `{id}` |
| **Update / Archive article (partial)** | `PATCH /api/articles/{id}` | Accepts partial fields or `{ "status": "archived" }` to unpublish immediately |
| **Lookup by external ID** | `GET /api/articles?external_id={external_id}` | Duplicate safety check (`200 { exists: true/false, data }`) |
| **List articles** | `GET /api/articles` | Filters: `?status=`, `?category=`, `?subcategory=`, `?page=`, `?limit=` |
| **Retract / unpublish article** | `DELETE /api/articles/{id}` | Hard-deletes document (or add `?mode=archive` to keep record with `status: "archived"`) |
| **Upload image (self-hosted)** | `POST /api/media` | `multipart/form-data`, field name `file` (JPEG/PNG/WebP/AVIF, max 8 MB). Optional `alt` text field |
| **Serve uploaded image** | `GET /api/media/{id}` | Public binary image stream with 1-year immutable caching |
| **List taxonomy** | `GET /api/categories` | Returns live category & subcategory slugs |

### External HTTPS Image URLs (R2 / S3 / CDN)
You do **not** have to call `POST /api/media` if your pipeline already uploads images to Cloudflare R2 or S3. Passing any external `https://...` URL in `cover_image` and `social_card_image` is supported directly (and `next.config.ts` allows `https://**` remote patterns).

---

## 2. Authentication

- **Header**: `Authorization: Bearer <API_INGEST_TOKEN>`
- **Local / Staging test token**: configured in `.env.local` as `API_INGEST_TOKEN` (default generated local staging token: `tds_stg_8f4c2a9e7b1d6035a8c4e9f2b7d1a604` — change before deploying staging/production).
- **IP Whitelisting**: Not required. Authentication is strictly enforced via constant-time Bearer token comparison (`crypto.timingSafeEqual`).
- Public `GET /api/categories`, `GET /api/media/{id}`, and `GET /api/articles` (returning only `status: "published"`) require no token; querying `?external_id=...`, non-published statuses, and all write endpoints (`POST`, `PUT`, `PATCH`, `DELETE`) require Bearer auth.

---

## 3. One Real Sample Article Request JSON & Field Rules

### Bilingual & Body Format Decisions
- **Bilingual format**: **Single API call** containing `translations.en` (required) and `translations.bn` (optional) in the same request so the frontend `EN | বাংলা` toggle switches between languages seamlessly on the same slug.
- **Body format**: Supports any one of **`body_markdown`** (recommended — supports paragraphs, `## headings`, `> blockquotes`, and `- lists`), **`body_html`** (safely parsed into clean text blocks, scripts stripped), or **`body_blocks`** (array of plain paragraph strings).
- **Duplicate safety**: `external_id` is required, unique, and indexed in MongoDB. Retries or duplicate submissions return `409 Conflict` (`code: "DUPLICATE_EXTERNAL_ID"`) along with the existing record.

### Exact Field Rules & Character Limits

| Field | Required | Type & Constraints |
| --- | --- | --- |
| `external_id` | Yes | `string`, unique, max `160` chars |
| `slug` | No | `string` kebab-case `a-z0-9-`, max `160` (auto-generated from English title if omitted) |
| `category` | Yes | `string` slug from `/api/categories` (e.g. `sports`, `tech-startup` / `tech`, `business`, `entertainment`) |
| `subcategory` | No | `string` slug valid under `category` |
| `status` | No | `"draft"` (default) \| `"published"` \| `"archived"` |
| `translations.en` | Yes | Translation object (`bn` uses the exact same shape and is optional) |
| `translations.<lang>.title` | Yes | `string`, max `160` chars (H1 headline) |
| `translations.<lang>.subtitle` | No | `string`, max `240` chars (dek) |
| `translations.<lang>.summary` | Yes | `string`, max `400` chars (excerpt / card lead) |
| `translations.<lang>.key_points` | No | `string[]`, max `6` bullet items, each max `200` chars |
| `translations.<lang>.body_markdown` / `body_html` / `body_blocks` | Yes (any 1) | Markdown (`max 100k`), HTML (`max 120k`), or `string[]` paragraphs |
| `translations.<lang>.meta_title` | No | `string`, max `70` chars |
| `translations.<lang>.meta_description` | No | `string`, max `160` chars |
| `tags` | No | `string[]`, max `12` tags, each max `40` chars |
| `author_name` / `author_role` | No | `string`, max `80` chars (defaults: `"Staff Reporter"` / `"Staff Correspondent"`) |
| `reading_time_minutes` | No | `integer` `1..60` (auto-calculated at ~200 wpm if omitted) |
| `published_at` | No | ISO-8601 UTC datetime string (e.g. `"2026-12-06T06:00:00Z"`, auto-set on publish if omitted) |
| `cover_image` | Yes | `https://...` CDN URL (e.g. R2/S3 `1200x630`) or `/api/media/{id}` |
| `cover_image_alt` | Yes | `string`, max `200` chars |
| `cover_image_caption` | No | `string`, max `260` chars |
| `cover_image_credit` | No | `string`, max `100` chars (default `"The Daily Staff"`) |
| `social_card_image` | No | `https://...` URL (`1080x1080`) or `/api/media/{id}` |
| `sources` | No | `Array<{ publisher: string, url: string }>` (max `20`) |
| `division` / `district` | No | Optional regional placement strings (max `60` chars) |
| `is_breaking` | No | `boolean` (default `false`) |

### Sample Request JSON (`POST /api/articles`)

```json
{
  "external_id": "wp-ingest-20261206-cricket-mirpur-01",
  "slug": "bangladesh-seals-thrilling-test-win-in-mirpur",
  "category": "sports",
  "subcategory": "cricket",
  "status": "published",
  "author_name": "Rafiqul Hasan",
  "author_role": "Senior Cricket Correspondent",
  "reading_time_minutes": 4,
  "published_at": "2026-12-06T06:30:00Z",
  "tags": ["Cricket", "Mirpur Test", "Bangladesh Tigers", "BCB"],
  "cover_image": "https://cdn.example.com/news/2026/12/mirpur-test-win-1200x630.jpg",
  "cover_image_alt": "Bangladesh bowlers celebrate taking the final wicket at Sher-e-Bangla National Cricket Stadium in Mirpur.",
  "cover_image_caption": "Players walk off the Mirpur pitch after wrapping up the fourth-innings chase inside two sessions.",
  "cover_image_credit": "The Daily Staff / Sports Desk",
  "social_card_image": "https://cdn.example.com/news/2026/12/mirpur-test-win-1080x1080.jpg",
  "division": "Dhaka",
  "district": "Dhaka",
  "is_breaking": false,
  "sources": [
    {
      "publisher": "Bangladesh Cricket Board Match Center",
      "url": "https://www.tigercricket.com.bd/match-center"
    }
  ],
  "translations": {
    "en": {
      "title": "Bangladesh seals thrilling 4-wicket Test win at Mirpur",
      "subtitle": "Left-arm spin duo dismantles visiting batting lineup before an unbroken seventh-wicket stand finishes the chase.",
      "summary": "Calm fourth-innings batting and sharp turn in Dhaka lifted Bangladesh to a crucial home Test series lead on Sunday afternoon.",
      "key_points": [
        "Left-arm spinners claimed 13 of the 20 visiting wickets across both innings.",
        "The hosts chased 184 inside 48 overs despite early pace swing.",
        "This marks Bangladesh's third home Test victory of the calendar year."
      ],
      "body_markdown": "DHAKA — Bangladesh wrapped up a tense four-wicket Test victory at Sher-e-Bangla National Cricket Stadium on Sunday, turning a tricky fourth-innings chase into an emphatic afternoon finish.\n\n## Spin discipline sets up the chase\n\nStarting the final day needing 112 runs with seven wickets in hand, the middle order rotated strike calmly against disciplined seam bowling before accelerating after lunch.\n\n> Staying patient on a wearing Mirpur surface made all the difference in the final hour.\n\n- Match tally: 13 wickets by left-arm spin\n- Winning partnership: 68 unbroken runs for the seventh wicket\n\nThe second Test begins next Friday in Chattogram with the hosts holding a 1-0 lead.",
      "meta_title": "Bangladesh seals thrilling Test win in Mirpur | The Daily Staff",
      "meta_description": "Spin dominance and a composed fourth-innings chase give Bangladesh a 1-0 home Test series lead in Mirpur."
    },
    "bn": {
      "title": "মিরপুরে রোমাঞ্চকর টেস্ট জয়ে সিরিজে এগিয়ে গেল বাংলাদেশ",
      "subtitle": "বাঁহাতি স্পিনের দাপটের পর সপ্তম উইকেটের অবিচ্ছিন্ন জুটিতে ৪ উইকেটের জয় নিশ্চিত হলো।",
      "summary": "ঢাকায় চতুর্থ ইনিংসে ধৈর্যশীল ব্যাটিং ও স্পিনারদের ধারাবাহিক সাফল্যে ঘরের মাঠের টেস্ট সিরিজে ১-০ ব্যবধানে এগিয়ে গেল স্বাগতিকেরা।",
      "key_points": [
        "দুই ইনিংস মিলিয়ে প্রতিপক্ষের ২০ উইকেটের ১৩টিই নিয়েছেন বাঁহাতি স্পিনাররা।",
        "শুরুর পেস সুইং সামলে ৪৮ ওভারের মধ্যেই ১৮৪ রানের লক্ষ্য ছুঁয়েছে দল।",
        "চলতি বছরে ঘরের মাঠে এটি বাংলাদেশের তৃতীয় টেস্ট জয়।"
      ],
      "body_markdown": "ঢাকা — মিরপুর শেরেবাংলা জাতীয় ক্রিকেট স্টেডিয়ামে রোববার বিকেলে নাটকীয় চতুর্থ দিনের লড়াই শেষে ৪ উইকেটের দুর্দান্ত টেস্ট জয় তুলে নিয়েছে বাংলাদেশ।\n\n## স্পিনারদের নিয়ন্ত্রণেই জয়ের ভিত\n\nশেষ দিনে জয়ের জন্য ১১২ রানের লক্ষ্যে নেমে মধ্যক্রমের ব্যাটাররা ধৈর্য ধরে সিঙ্গেল নিয়ে চাপ সামলান এবং মধ্যাহ্নবিরতির পর রানের গতি বাড়ান।\n\n> মিরপুরের টার্নিং উইকেটে শান্ত থাকাটাই শেষ ঘণ্টার পার্থক্য গড়ে দিয়েছে।\n\nআগামী শুক্রবার চট্টগ্রামে সিরিজের দ্বিতীয় ও শেষ টেস্ট শুরু হবে।",
      "meta_title": "মিরপুরে রোমাঞ্চকর টেস্ট জয় বাংলাদেশের | দ্য ডেইলি স্টাফ",
      "meta_description": "মিরপুরে স্পিনারদের নৈপুণ্যে ৪ উইকেটের জয়ে টেস্ট সিরিজে এগিয়ে গেল বাংলাদেশ।"
    }
  }
}
```

---

## 4. Exact Category & Subcategory Slugs

Live list is always available at `GET /api/categories`.

| Main Category | Exact `category` Slug (Alias) | Exact `subcategory` Slugs |
| --- | --- | --- |
| **Sports** | `sports` | `cricket`, `football`, `global-sports`, `athletics-chess` |
| **Tech & Startup** | `tech-startup` *(alias `tech` also accepted and normalized to `tech-startup`)* | `ai-software`, `gadgets`, `startups-cyber`, `fintech-telecom` |
| **Business** | `business` | `markets-banking`, `rmg-exports`, `economy-policy`, `corporate` |
| **Entertainment** | `entertainment` | `cinema-ott`, `music-arts`, `literature-culture`, `media-celebrity` |
| **Bangladesh** | `bangladesh` | `politics-parliament`, `dhaka-metro`, `climate-agriculture`, `infrastructure` |
| **World** | `world` | `south-asia`, `geopolitics`, `global-economy`, `climate-science` |
| **Opinion** | `opinion` | `editorial`, `columns`, `analysis` |
| **Lifestyle** | `lifestyle` | `food-travel`, `heritage-design`, `wellness` |
| **Spotlight / Voices / Photos / Videos / News** | `spotlight`, `voices`, `photos`, `videos`, `news` | *(none)* |

---

## 5. Sample Responses & Live Article URL Pattern

### Sample `POST /api/articles` Response (`201 Created`)

```json
{
  "data": {
    "id": "6933c9e1a41b8d2f40a1e812",
    "external_id": "wp-ingest-20261206-cricket-mirpur-01",
    "slug": "bangladesh-seals-thrilling-test-win-in-mirpur",
    "status": "published",
    "category": "sports",
    "subcategory": "cricket",
    "reading_time_minutes": 4,
    "published_at": "2026-12-06T06:30:00.000Z",
    "urls": {
      "en": "https://thedailystaff.example.com/en/news/bangladesh-seals-thrilling-test-win-in-mirpur",
      "bn": "https://thedailystaff.example.com/bn/news/bangladesh-seals-thrilling-test-win-in-mirpur",
      "canonical": "https://thedailystaff.example.com/en/news/bangladesh-seals-thrilling-test-win-in-mirpur"
    },
    "created_at": "2026-12-06T06:35:00.000Z",
    "updated_at": "2026-12-06T06:35:00.000Z"
  }
}
```

### Sample `POST /api/media` Response (`201 Created`)

```json
{
  "data": {
    "id": "6933c9caa41b8d2f40a1e80e",
    "url": "https://thedailystaff.example.com/api/media/6933c9caa41b8d2f40a1e80e",
    "path": "/api/media/6933c9caa41b8d2f40a1e80e",
    "mime_type": "image/jpeg",
    "size": 148920,
    "alt": "Players celebrating at Mirpur stadium",
    "created_at": "2026-12-06T06:34:50.000Z"
  }
}
```

### Live Frontend URL Patterns
- **English page**: `https://<domain>/en/news/{slug}` (also mirrored at `/article/{slug}`)
- **Bangla page**: `https://<domain>/bn/news/{slug}`
