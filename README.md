# Petrobangla AM (CSE/IT) Prep

Petrobangla Assistant Manager (CSE/IT/ICT) পরীক্ষার ৬ সপ্তাহের প্রস্তুতি সাইট। [Astro Starlight](https://starlight.astro.build) দিয়ে তৈরি।

## লোকালি চালানো

```bash
npm install
npm run dev        # http://localhost:4321
```

সার্চ শুধু build-এর পর কাজ করে:

```bash
npm run build
npm run preview
```

## Vercel-এ ডিপ্লয়

1. এই ফোল্ডারটি একটি GitHub repo-তে push করুন।
2. vercel.com → **Add New → Project** → repo বেছে নিন।
3. Framework Preset স্বয়ংক্রিয়ভাবে **Astro** ধরবে। Build command `npm run build`, output `dist` — কিছু বদলাতে হবে না।
4. **Deploy**। এরপর প্রতিবার GitHub-এ push করলে সাইট নিজে থেকে আপডেট হবে।

ডিপ্লয়ের পর `astro.config.mjs`-এর `site:` লাইনে আপনার আসল Vercel URL বসান।

## কনটেন্ট কোথায় কী

```
src/
├── content/docs/
│   ├── index.mdx                 ← হোম পেজ
│   ├── strategy/                 ← পরীক্ষার ধরন, বিশ্লেষণ, বিগত প্রশ্ন
│   └── week-1/ … week-6/         ← প্রতি সপ্তাহের পেজ
├── data/mcq/
│   └── week-1.json …             ← MCQ প্রশ্ন (শুধু এই ফাইল এডিট করলেই চলবে)
├── components/Quiz.astro         ← MCQ কম্পোনেন্ট
└── styles/custom.css             ← রং, ফন্ট, Tier ব্যাজ
```

## নতুন কিছু যোগ করা

### নতুন নোট পেজ

`src/content/docs/week-N/` ফোল্ডারে একটি `.mdx` ফাইল বানান:

```mdx
---
title: পেজের শিরোনাম
sidebar:
  order: 9          # সাইডবারে কোথায় বসবে
---

এখানে Markdown-এ লিখুন।

<details>
<summary>সমাধান</summary>

লুকানো সমাধান এখানে।
</details>
```

সাইডবারে নিজে থেকেই দেখাবে।

### নতুন MCQ

`src/data/mcq/week-N.json`-এর `questions` তালিকায় যোগ করুন:

```json
{
  "id": "w1-41",
  "topic": "C Output",
  "tier": 1,
  "q": "What is the output?",
  "code": "printf(\"%d\", 5/2);",
  "options": ["2", "2.5", "3", "Error"],
  "answer": 0,
  "explain": "দুটি int ভাগ করলে দশমিক কাটা যায় — <b>2</b>।",
  "source": "Petrobangla 2024"
}
```

- `answer` = সঠিক অপশনের index, **0 থেকে শুরু** (A = 0, B = 1, C = 2, D = 3)
- `code`, `tier`, `source`, `topic` ঐচ্ছিক
- `q`, `options`, `explain`-এ `<b>`, `<code>` এর মতো ছোট HTML চলবে

যেকোনো পেজে কুইজ বসাতে:

```mdx
import Quiz from '../../../components/Quiz.astro';

<Quiz set="week-1" />                      {/* সব প্রশ্ন */}
<Quiz set="week-1" minutes={20} />         {/* টাইমারসহ */}
<Quiz set="week-1" topic="C Output" />     {/* শুধু একটি টপিক */}
```

### MDX-এর একটি সতর্কতা

`.mdx` ফাইলে সাধারণ লেখার মধ্যে `{` বা `<` সরাসরি লিখলে build ভেঙে যায়। কোড ব্লকের (```` ``` ````) বা inline code-এর (`` ` ``) ভেতরে সমস্যা নেই। সাধারণ লেখায় লিখতে হলে `\{` এবং `&lt;` ব্যবহার করুন — অথবা build-এর আগে এই স্ক্রিপ্ট চালান, এটা নিজে থেকে ঠিক করে দেয়:

```bash
python3 scripts/fix-mdx.py
```

## বিষয়ভিত্তিক শেখা (subjects)

প্রথম বিষয়: `src/content/docs/subjects/networking/`। প্রতিটি বিষয়ে থাকে:

| ফাইল | কাজ |
|---|---|
| `src/data/subjects/<বিষয়>.json` | টপিকের তালিকা (key, শিরোনাম, পেজের slug) — অগ্রগতি টেবিল এখান থেকে |
| `src/data/cards/<বিষয়>.json` | রিকল কার্ড `{ id, topic, q, a }` — `topic` = টপিকের key; `id` কখনো বদলাবে না (বদলালে সেই কার্ডের রিভিশন সূচি মুছে যাবে) |
| `src/data/mcq/net-practice.json` | টপিক অনুযায়ী MCQ — `topic` = টপিকের পুরো শিরোনাম |
| `src/data/mcq/net-exam.json` | শুধু পরীক্ষার প্রশ্নভাণ্ডার |
| `index.mdx`, টপিক পেজ, `revision.mdx`, `written-qa.mdx`, `mcq-practice.mdx`, `mcq-exam.mdx` | পেজগুলো |

কম্পোনেন্ট: `Flashcards.astro` (রিকল ও রিভিশন, spaced repetition — `src/lib/srs.ts`), `MarkDone.astro`, `SubjectProgress.astro`, `ExamQuiz.astro` (এলোমেলো পরীক্ষা)। অগ্রগতি ব্যবহারকারীর ব্রাউজারের localStorage-এ থাকে।

**নতুন বিষয় যোগ করতে** (যেমন Database): `subjects/networking` ফোল্ডারের মতো `subjects/database` বানাও, উপরের তিন ধরনের JSON তৈরি করো, আর `astro.config.mjs`-এর "বিষয়ভিত্তিক শেখা" গ্রুপে একটি লাইন যোগ করো।

## হালনাগাদ রাখার তালিকা

সাম্প্রতিক তথ্যের পেজগুলো পরীক্ষার আগে মিলিয়ে নিন:

- `src/content/docs/week-4/04-gk-current-bd.mdx` — বাংলাদেশ (পদধারী, বাজেট, নির্বাচন)
- `src/content/docs/week-5/05-gk-current-world.mdx` — আন্তর্জাতিক (নতুন জাতিসংঘ মহাসচিব ইত্যাদি)
- `src/content/docs/week-1/05-gk-energy.mdx` — পেট্রোবাংলা ও জ্বালানি খাত
- `src/content/docs/strategy/exam-pattern.mdx` — প্রবেশপত্রে নতুন মানবণ্টন এলে
