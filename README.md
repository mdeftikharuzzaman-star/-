# ভয়াল — BHOYAL

লাইভ: https://bhoyal.vercel.app/

বাংলা ডিটেকটিভ হরর ও অ্যানিমেশন গল্পের ভিডিও ওয়েবসাইট। ডার্ক সিনেমাটিক OTT ধাঁচের ডিজাইন, ফোন-ফার্স্ট, সম্পূর্ণ বাংলা UI।

A Bengali detective-horror animated story video website with a dark cinematic OTT-style design, phone-first layout, and a fully Bengali UI.

## কী কী আছে / Features

- অটো-বদলানো হিরো ক্যারোসেল (৫টি ফিচার্ড গল্প, ডট, তীর, সোয়াইপ)
- প্রফেশনাল লোগো: বাংলা "ভ" অক্ষর থেকে তৈরি ভূত (সোনালি স্ট্রোক, লাল চোখ-দাঁত); আরও ২টা কনসেপ্ট workspace/your_files/bhoyal-logo-options/ এ
- হিরো ব্যাকগ্রাউন্ডে ভয়ংকর looping ভিডিও (কুয়াশাচ্ছন্ন সুড়ঙ্গে অবয়ব এগিয়ে আসে, light flicker, muted autoplay, poster fallback, reduced-motion/data-saver-এ poster)
- অ্যানিমেশন: হিরোতে কুয়াশা ও জোনাকি-কণা, টাইপিং ট্যাগলাইন, স্ক্রল-রিভিল, কার্ড hover-এ zoom+glow+প্লে আইকন, মাঝে মাঝে বিদ্যুৎ ঝলক, ছোট intro, ডেস্কটপে torch-light কার্সর glow (prefers-reduced-motion সম্মান করে)
- রিসার্চ করে যোগ: ভয়-মাত্রা মিটার (কার্ড/হিরো/watch), "আজ রাতে কতটা ভয় চাও?" মুড slider, "আমাকে ভয় দেখাও" shuffle, "কারণ তুমি দেখেছ…" সারি, বাংলা+Banglish সার্চ সাজেশন, সম্পাদকীয় কালেকশন, কীবোর্ড শর্টকাট (/ সার্চ, ←/→ হিরো, R shuffle)
- নতুন সেকশন: "আজকের গল্প" (তারিখ অনুযায়ী ঘোরে), "আসছে শীঘ্রই" countdown (আগামীকাল রাত ৯টা), "আজকের টপ ১০" র‍্যাংকিং, কমিউনিটি পোল (ভোট localStorage-এ), বড় ক্যাটাগরি টাইলস
- ক্যাটাগরি চিপস ও ফিল্টার: ডিটেকটিভ হরর, গ্রামের গল্প, শহরের গল্প, সত্য ঘটনা
- সিরিজ সেকশন — ক্লিক করলেই পার্ট ১–৫ ক্রমে, দেখা/না-দেখা অবস্থাসহ
- Shorts সারি, ট্রেন্ডিং, নতুন এসেছে, "যেখানে থেমেছিলেন" (Continue Watching)
- ওয়াচ পেজ: লাইক, সেভ, শেয়ার, সাবস্ক্রাইব, "পরের পার্ট", Up Next
  - নিজের স্টোরেজের ভিডিও ফাইলের (MP4/WebM) লিংক থাকলে ভিডিও সাইটেই চলে
- অ্যাকাউন্ট ও চ্যানেল তৈরি, নিজের ভিডিও আপলোড
  - আপলোড প্রথমে "পর্যালোচনার অপেক্ষায়" থাকে, স্টুডিও থেকে অনুমোদন দিলে প্রকাশ হয়
  - স্টুডিও থেকে সম্পাদনা ও মোছা যায়
- ডার্ক মোড / লাইট মোড টগল (পছন্দ সেভ থাকে)
- ফুটারে যোগাযোগ / অভিযোগ / গল্পের আইডিয়া পাঠানোর ফর্ম (বার্তা স্টুডিওতে দেখা যায়)
- ফোনে বটম নেভিগেশন: হোম, Shorts, সার্চ, লাইব্রেরি

## লোকালি চালানো / Run locally

কোনো বিল্ড স্টেপ নেই। ফোল্ডারটা যেকোনো স্ট্যাটিক সার্ভারে চালালেই হবে:

```bash
cd bhoyal
python3 -m http.server 8000
# তারপর ব্রাউজারে খুলুন: http://localhost:8000
```

অথবা `index.html` সরাসরি ব্রাউজারে খুললেও চলবে।

No build step. Serve the folder with any static server (above), or open `index.html` directly.

## গুরুত্বপূর্ণ নোট / Important note

এই GitHub Pages সংস্করণটি **ফ্রন্ট-এন্ড ডেমো**। অ্যাকাউন্ট, আপলোড, লাইক/সেভ, দেখার অগ্রগতি ও বার্তা — সবই দর্শকের **নিজের ব্রাউজারে (localStorage)** সেভ থাকে; কোনো সার্ভার বা আসল ডেটাবেস নেই, পাসওয়ার্ডও নেওয়া হয় না। তাই এক ব্রাউজারে তৈরি করা অ্যাকাউন্ট/আপলোড অন্য ডিভাইসে দেখা যাবে না। ডেমো গল্পগুলো (১৭টি) উদাহরণ হিসেবে দেওয়া; আসল ভিডিও যোগ করতে স্টুডিও থেকে নিজের স্টোরেজের ভিডিও ফাইলের লিংকসহ আপলোড করুন। ভিডিও YouTube-এ ছাড়া হবে না, ওয়েবসাইটেই থাকবে।

This GitHub Pages version is a **front-end demo**. Accounts, uploads, likes/saves, watch progress, and messages are stored only in the visitor's **browser (localStorage)** — there is no server or real database, and no passwords are collected. Data created in one browser will not appear on another device.

## পরবর্তী ধাপ / Planned next steps

আসল লাইভ সংস্করণের পরিকল্পনা:

1. **Vercel** — GitHub রিপোজিটরি থেকে অটো-ডিপ্লয় ও হোস্টিং
2. **Supabase** — আসল অ্যাকাউন্ট/লগইন, ডেটাবেস (ভিডিও, কমেন্ট, সাবস্ক্রিপশন), ফাইল স্টোরেজ
3. **নিজের ভিডিও স্টোরেজ/স্ট্রিমিং** — ভিডিও ওয়েবসাইটেই থাকবে (YouTube-এ নয়): Cloudflare R2/Stream বা Supabase Storage থেকে সরাসরি সাইটে চলবে
4. **নিজস্ব ডোমেইন** — যেমন `bhoyal.com` (উদাহরণ), Vercel-এ যুক্ত করে SSLসহ

Planned production stack: Vercel/Netlify hosting (auto-deploy from GitHub), Supabase for real auth/database, Cloudflare R2/Stream for the site's own video storage and streaming (videos are NOT published on YouTube), and a custom domain.

## ফাইল / Files

| ফাইল | কাজ |
|---|---|
| `index.html` | পেজের কাঠামো |
| `styles.css` | ডার্ক/লাইট থিমসহ সব স্টাইল |
| `app.js` | ডেটা, রেন্ডারিং, ক্যারোসেল, ওয়াচ/সিরিজ/স্টুডিও লজিক |

## ক্রেডিট / Credits

- হিরো ব্যাকগ্রাউন্ড ভিডিও: "Silhouette of Woman Walking in Darkness" — Artur Szczubelek, Pexels (https://www.pexels.com/video/silhouette-of-woman-walking-in-darkness-12291839/), Pexels License-এর অধীনে এডিট করে ব্যবহৃত।
