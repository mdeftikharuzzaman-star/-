"use strict";
/* DEAD ZONE — static site (bhoyal.vercel.app). All data is browser-local (localStorage). */

const CATEGORIES = ["সব", "ভূতের গল্প", "হরর", "রহস্য", "2D Animation"];
const MAIN_CHANNEL = "DEAD ZONE";

const SEED_VIDEOS = [
  {id:"launch-13-1", title:"শেষ লঞ্চের তেরো নম্বর টিকিট | পার্ট ১ — বাড়তি নাম", series:"শেষ লঞ্চের তেরো নম্বর টিকিট", part:1, category:"ডিটেকটিভ হরর", categories:["ভূতের গল্প","হরর","রহস্য","ডিটেকটিভ হরর"], tags:["ভূতের গল্প","হরর গল্প","লঞ্চ","রহস্য","বাংলা অ্যানিমেশন","detective horror","ghost story bangla"], duration:"৩:৫২", views:"নতুন", age:"আজ", scene:"house", hue:210, channel:MAIN_CHANNEL, fear:4, real:true,
   thumb:"assets/launch-part1-thumb.jpg",
   thumbB64:"https://raw.githubusercontent.com/mdeftikharuzzaman-star/-/main/assets/launch-part1-thumb.jpg.b64",
   videoSrc:"assets/launch-part1.mp4",
   videoB64:Array.from({length:25}, (_, i) => "https://raw.githubusercontent.com/mdeftikharuzzaman-star/-/main/assets/launch-part1.mp4.b64." + (i + 1)),
   premise:"শীতের রাতে সদরঘাট থেকে ছাড়ল পুরনো লঞ্চ এম ভি সুরমা। টিকিট চেকার আরিফ যাত্রীর তালিকা গুনতে গিয়ে দেখল, তালিকায় একটা নাম বেশি! কে এই বাড়তি যাত্রী? শুরু হলো এক ভয়ংকর রহস্য।",
   description:"শীতের রাতে সদরঘাট থেকে ছাড়ল পুরনো লঞ্চ এম ভি সুরমা। টিকিট চেকার আরিফ যাত্রীর তালিকা গুনতে গিয়ে দেখল — তালিকায় একটা নাম বেশি! কেবিন ৩০২ খালি থাকার কথা, অথচ ভেতরে ভেজা বিছানা আর জানালায় ভেজা হাতের ছাপ। কে এই বাড়তি যাত্রী, আর নুসরাত নামটা তালিকায় এলো কোথা থেকে?\nDEAD ZONE-এর প্রথম ভিডিওর প্রথম পার্ট। পরের পার্ট শিগগিরই আসছে ইনশাআল্লাহ।"},
  /* ভূতের গল্প (2D Animation) — স্যারের নির্দেশ (2026-12-30): এই ভিডিও হোমে শুধু
     "ভূতের গল্প" সেকশনেই দেখাবে, অন্য কোনো shelf-এ নয় (onlySection flag)।
     সার্চ/ক্যাটাগরি ফিল্টারে পাওয়া যাবে। প্লেয়ার: আগে সরাসরি ফাইল (videoSrc,
     Vercel থেকে stream হয়), ফাইল না পেলে base64 chunk (38টি, প্রতি ~1.4MB) থেকে চলবে। */
  {id:"bish-taka-2", title:"বিশ টাকার রিচার্জ — দ্বিতীয় পর্ব: খাতার পাতা", series:"বিশ টাকার রিচার্জ", part:2, category:"ভূতের গল্প", categories:["ভূতের গল্প","হরর","রহস্য","2D Animation"], section:"ভূতের গল্প", format:"2D Animation", tags:["ভূতের গল্প","বাংলা ভূতের গল্প","হরর গল্প","রহস্য গল্প","2D অ্যানিমেশন","বাংলা অ্যানিমেশন","বিশ টাকার রিচার্জ","খাতার পাতা","ফোনকল হরর","ghost story bangla","bangla horror animation","2d animation bangla","dead zone"], duration:"৫:১৮", views:"নতুন", age:"আজ", scene:"phone", hue:160, channel:MAIN_CHANNEL, fear:4, real:true, onlySection:"ভূতের গল্প",
   thumb:"assets/bish-taka-part2-thumb.jpg",
   thumbB64:"https://raw.githubusercontent.com/mdeftikharuzzaman-star/-/main/assets/bish-taka-part2-thumb.jpg.b64",
   videoSrc:"assets/bish-taka-part2.mp4",
   videoB64:Array.from({length:38}, (_, i) => "https://raw.githubusercontent.com/mdeftikharuzzaman-star/-/main/assets/bish-taka-part2.mp4.b64." + (i + 1)),
   premise:"দোকানদার মামার পুরোনো খাতায় সুমনের নামের পাশে প্রতি মাসে একই এন্ট্রি — বিশ টাকা, বিশ টাকা, বিশ টাকা। কিন্তু একটা মাসে ‘বিশ’ লেখা আছে অন্য কারো হাতে। সেই হাতটা কার?",
   description:"সুমন কোথায় গেল — এই প্রশ্নের উত্তর খুঁজতে সাকিব এবার নেমেছে নিজেই। রিচার্জের দোকানের হলুদ হয়ে যাওয়া খাতা, ফার্মেসিতে দুই বছর ধরে পড়ে থাকা ওষুধের প্যাকেট, আর পুরোনো মেসের স্টোররুমে ফেলে যাওয়া একটা ব্যাগ — প্রতিটা সূত্রই সাকিবকে টেনে নিচ্ছে আরও গভীরে।\nকিন্তু খাতার একটা পাতায় এমন কিছু লেখা আছে, যা দোকানদার মামা নিজেও লেখেননি। আর রাত দুইটা তেরোর ফোন এবার শুধু সুমনের মায়ের কাছেই যাচ্ছে না…\nশেষ পর্যন্ত সাকিব কাকে বিশ্বাস করবে — নিজের কানকে, নাকি নিজের গলাকেই?"},
  {id:"sat-tala-1", title:"সাত তলার ওপরে — লিফট থামল অষ্টম তলায়", series:"সাত তলার ওপরে", part:1, category:"ডিটেকটিভ হরর", duration:"৫:৪২", views:"১.২ লাখ", age:"২ দিন আগে", scene:"lift", hue:348, channel:MAIN_CHANNEL, premise:"ছয় তলার বিল্ডিংয়ে লিফট থামল এমন এক তলায়, যেই তলাটাই নেই। নাইট গার্ড রফিক দরজা খুলতেই দেখল, অন্ধকার করিডরে সারি দিয়ে দাঁড়িয়ে আছে চাবি হাতে মানুষ।", description:"সাত তলার ওপরে সিরিজের প্রথম পার্ট।\nরাত বারোটার পর লিফট নিজে নিজে উঠে যায় অষ্টম তলায়। রফিককে বের করতে হবে, এই বিল্ডিংয়ে আসলে কী লুকিয়ে আছে।"},
  {id:"sat-tala-2", title:"সাত তলার ওপরে — চাবিওয়ালাদের মিছিল", series:"সাত তলার ওপরে", part:2, category:"ডিটেকটিভ হরর", duration:"৫:৫৮", views:"৯৮ হাজার", age:"১ দিন আগে", scene:"lift", hue:340, channel:MAIN_CHANNEL, premise:"প্রতিটি চাবি একেকটা বন্ধ দরজার। রফিক খুঁজতে থাকে কোন দরজার পেছনে তার নিজের নাম লেখা।", description:"সাত তলার ওপরে — পার্ট ২।\nচাবিওয়ালারা কথা বলে না, শুধু ইশারা করে। একটা দরজা খুলতেই বেরিয়ে আসে ত্রিশ বছর আগের এক রাতের গন্ধ।"},
  {id:"sat-tala-3", title:"সাত তলার ওপরে — শেষ দরজা", series:"সাত তলার ওপরে", part:3, category:"ডিটেকটিভ হরর", duration:"৬:১০", views:"৮৭ হাজার", age:"আজ", scene:"lift", hue:355, channel:MAIN_CHANNEL, premise:"শেষ দরজার ওপাশে যা আছে, তা দেখলে আর ফেরা যায় না। রফিক তবু চাবিটা ঘোরায়।", description:"সাত তলার ওপরে — শেষ পার্ট।\nসব রহস্যের উত্তর একটা ঘরে। কিন্তু উত্তরটা জানার দাম দিতে হবে রফিককেই।"},
  {id:"shesh-bus-1", title:"শেষ বাসের যাত্রী — খালি সিটের মহিলা", series:"শেষ বাসের যাত্রী", part:1, category:"শহরের গল্প", duration:"৪:৫৫", views:"৭৬ হাজার", age:"৩ দিন আগে", scene:"bus", hue:262, channel:MAIN_CHANNEL, premise:"রাত সাড়ে বারোটার শেষ বাসে প্রতিদিন একই সিটে বসে থাকেন এক মহিলা। কন্ডাক্টর বলে, ওই সিটে কেউ বসে না পাঁচ বছর ধরে।", description:"শেষ বাসের যাত্রী — পার্ট ১।\nঢাকার রাতের রাস্তা, খালি বাস, আর এক যাত্রী যার টিকিট কাটা হয় না কখনো।"},
  {id:"shesh-bus-2", title:"শেষ বাসের যাত্রী — স্টপেজ যেখানে কেউ নামে না", series:"শেষ বাসের যাত্রী", part:2, category:"শহরের গল্প", duration:"৫:২০", views:"৬৪ হাজার", age:"২ দিন আগে", scene:"bus", hue:250, channel:MAIN_CHANNEL, premise:"বাস থামে এমন এক স্টপেজে, যেটা রুটেই নেই। মহিলা এবার ড্রাইভারের দিকে তাকিয়ে হাসলেন।", description:"শেষ বাসের যাত্রী — পার্ট ২।\nড্রাইভার জানে এই স্টপেজের কথা। সে জানে, এখানে থামলে কী হয়।"},
  {id:"pukur-1", title:"পুকুরপাড়ের ডাক — নাম ধরে ডাকে কে?", series:"পুকুরপাড়ের ডাক", part:1, category:"গ্রামের গল্প", duration:"৫:১৫", views:"১.৫ লাখ", age:"৫ দিন আগে", scene:"pond", hue:190, channel:MAIN_CHANNEL, premise:"সন্ধ্যার পর পুকুরপাড় থেকে মায়ের গলায় ডাক আসে। কিন্তু মা তো তখন ঘরেই ঘুমিয়ে।", description:"পুকুরপাড়ের ডাক — পার্ট ১।\nগ্রামের পুরনো পুকুর, বাঁশঝাড় আর নিশির ডাকের মতো এক কণ্ঠ।"},
  {id:"pukur-2", title:"পুকুরপাড়ের ডাক — জলে ভাসা চুল", series:"পুকুরপাড়ের ডাক", part:2, category:"গ্রামের গল্প", duration:"৫:৪০", views:"১.১ লাখ", age:"৪ দিন আগে", scene:"pond", hue:175, channel:MAIN_CHANNEL, premise:"পুকুরের জলে ভাসে লম্বা চুল, কিন্তু মাথাটা দেখা যায় না। গ্রামের বুড়োরা বলে, এই পুকুরে নামতে নেই।", description:"পুকুরপাড়ের ডাক — পার্ট ২।\nপঞ্চাশ বছর আগের এক ডুবে যাওয়া মেয়ের গল্প ফিরে আসে।"},
  {id:"station-1", title:"বন্ধ স্টেশনের শেষ হুইসেল", series:"বন্ধ স্টেশনের শেষ হুইসেল", part:1, category:"ডিটেকটিভ হরর", duration:"৫:০৫", views:"৫৯ হাজার", age:"৬ দিন আগে", scene:"train", hue:28, channel:MAIN_CHANNEL, premise:"বিশ বছর ধরে বন্ধ স্টেশনে রাত তিনটায় শোনা যায় ট্রেনের হুইসেল। স্টেশনমাস্টারের ছেলে ফিরে আসে সত্য জানতে।", description:"বন্ধ স্টেশনের শেষ হুইসেল — পার্ট ১।\nযে ট্রেনটা কখনো পৌঁছায়নি, তার যাত্রীরা এখনো অপেক্ষা করে।"},
  {id:"station-2", title:"বন্ধ স্টেশনের শেষ হুইসেল — ১৩ নম্বর যাত্রী", series:"বন্ধ স্টেশনের শেষ হুইসেল", part:2, category:"ডিটেকটিভ হরর", duration:"৫:৩৩", views:"৫১ হাজার", age:"৫ দিন আগে", scene:"train", hue:18, channel:MAIN_CHANNEL, premise:"পুরনো রেজিস্টারে বারোজন যাত্রীর নাম। কিন্তু প্ল্যাটফর্মে দাঁড়িয়ে থাকে তেরোজন।", description:"বন্ধ স্টেশনের শেষ হুইসেল — পার্ট ২।\nতেরো নম্বর যাত্রীটি কে, সেটাই এই গল্পের সবচেয়ে বড় রহস্য।"},
  {id:"jomidar-1", title:"পুরনো জমিদারবাড়ি — আয়নার ঘর", series:"পুরনো জমিদারবাড়ি", part:1, category:"গ্রামের গল্প", duration:"৫:৫০", views:"৯২ হাজার", age:"১ সপ্তাহ আগে", scene:"house", hue:96, channel:MAIN_CHANNEL, premise:"জমিদারবাড়ির আয়নার ঘরে ঢুকলে নিজের প্রতিবিম্ব এক সেকেন্ড দেরিতে নড়ে।", description:"পুরনো জমিদারবাড়ি — পার্ট ১।\nশত বছরের পুরনো বাড়ি, সিল করা ঘর, আর একটা আয়না যেটা ভাঙা যায় না।"},
  {id:"jomidar-2", title:"পুরনো জমিদারবাড়ি — সিল করা দরজা", series:"পুরনো জমিদারবাড়ি", part:2, category:"গ্রামের গল্প", duration:"৬:০২", views:"৮০ হাজার", age:"৬ দিন আগে", scene:"house", hue:110, channel:MAIN_CHANNEL, premise:"সিল করা দরজার ওপাশ থেকে প্রতি রাতে শোনা যায় পায়ের শব্দ। আজ দরজাটা নিজে নিজে খুলে গেল।", description:"পুরনো জমিদারবাড়ি — পার্ট ২।\nবাড়ির শেষ উত্তরাধিকারী ফিরে এসেছে। বাড়িটা তাকে চিনতে পেরেছে।"},
  {id:"phonecall-1", title:"রাত তিনটার ফোনকল — সত্য ঘটনা অবলম্বনে", series:"রাত তিনটার ফোনকল", part:1, category:"সত্য ঘটনা", duration:"৪:৪৮", views:"১.৮ লাখ", age:"১ সপ্তাহ আগে", scene:"phone", hue:210, channel:MAIN_CHANNEL, premise:"প্রতি রাত তিনটায় অচেনা নম্বর থেকে কল আসে। ধরলেই শোনা যায় নিজেরই কণ্ঠ, কাঁদছে।", description:"রাত তিনটার ফোনকল — পার্ট ১।\nদর্শকের পাঠানো সত্য ঘটনা অবলম্বনে। নাম ও জায়গা বদলে দেওয়া হয়েছে।"},
  {id:"phonecall-2", title:"রাত তিনটার ফোনকল — কলটা রেকর্ড করা হলো", series:"রাত তিনটার ফোনকল", part:2, category:"সত্য ঘটনা", duration:"৫:১২", views:"১.৪ লাখ", age:"৬ দিন আগে", scene:"phone", hue:225, channel:MAIN_CHANNEL, premise:"এবার কলটা রেকর্ড করা হলো। রেকর্ডিং চালাতেই শোনা গেল, পেছনে আরেকজনও কথা বলছে।", description:"রাত তিনটার ফোনকল — পার্ট ২।\nঘটনাটা এরপর আরও ভয়ংকর দিকে মোড় নেয়।"},
  /* আসল Shorts (2026-12-30, স্যারের নির্দেশ): ডেমো/ভুয়া Shorts সব সরানো হয়েছে।
     এই দুটো আসল ভিডিও থেকে কাটা, ভয়েসসহ playable vertical Short। */
  {id:"short-launch-1", title:"তালিকায় একটা নাম বেশি! — শেষ লঞ্চের তেরো নম্বর টিকিট", series:"", part:0, category:"ভূতের গল্প", categories:["ভূতের গল্প","হরর","রহস্য"], tags:["ভূতের গল্প","shorts","লঞ্চ","রহস্য","dead zone"], duration:"০:৪২", views:"নতুন", age:"আজ", scene:"house", hue:210, channel:MAIN_CHANNEL, fear:4, real:true, isShort:true,
   thumb:"assets/short-launch-part1-thumb.jpg",
   thumbB64:"https://raw.githubusercontent.com/mdeftikharuzzaman-star/-/main/assets/short-launch-part1-thumb.jpg.b64",
   videoSrc:"assets/short-launch-part1.mp4",
   videoB64:Array.from({length:6}, (_, i) => "https://raw.githubusercontent.com/mdeftikharuzzaman-star/-/main/assets/short-launch-part1.mp4.b64." + (i + 1)),
   premise:"যাত্রীর তালিকায় একটা নাম বেশি — বাড়তি যাত্রীটা কে?",
   description:"শেষ লঞ্চের তেরো নম্বর টিকিট | পার্ট ১ থেকে সবচেয়ে রহস্যময় মুহূর্ত। পুরো গল্পটা ওয়েবসাইটেই আছে।"},
  {id:"short-bish-taka-2", title:"আম্মা, ওইটা আমি না! — বিশ টাকার রিচার্জ", series:"", part:0, category:"ভূতের গল্প", categories:["ভূতের গল্প","হরর","রহস্য","2D Animation"], tags:["ভূতের গল্প","shorts","2D অ্যানিমেশন","বিশ টাকার রিচার্জ","dead zone"], duration:"০:৪২", views:"নতুন", age:"আজ", scene:"phone", hue:160, channel:MAIN_CHANNEL, fear:4, real:true, isShort:true,
   thumb:"assets/short-bish-taka-part2-thumb.jpg",
   thumbB64:"https://raw.githubusercontent.com/mdeftikharuzzaman-star/-/main/assets/short-bish-taka-part2-thumb.jpg.b64",
   videoSrc:"assets/short-bish-taka-part2.mp4",
   videoB64:Array.from({length:3}, (_, i) => "https://raw.githubusercontent.com/mdeftikharuzzaman-star/-/main/assets/short-bish-taka-part2.mp4.b64." + (i + 1)),
   premise:"ফোনের ওপাশে নিজেরই গলা — কিন্তু ওইটা সে না!",
   description:"বিশ টাকার রিচার্জ — দ্বিতীয় পর্ব: খাতার পাতা থেকে সবচেয়ে ভয়ংকর মুহূর্ত। পুরো পর্বটা ওয়েবসাইটের ভূতের গল্প সেকশনে আছে।"}
];

const FEATURED_IDS = ["launch-13-1", "sat-tala-1", "pukur-1", "phonecall-1", "shesh-bus-1", "jomidar-1"];

/* ---------- State ---------- */
const STATE_KEY = "bhoyalStateV1";
const defaultState = {
  theme: "dark", profile: null, channel: null,
  likes: {}, saves: {}, subscriptions: {}, progress: {},
  userVideos: [], messages: [], pollVote: null, mood: 3, lastWatchedId: null
};
let state = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) return Object.assign({}, defaultState, JSON.parse(raw));
  } catch (e) { /* storage unavailable */ }
  return Object.assign({}, defaultState);
}
function saveState() {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

let activeCategory = "সব";
let searchQuery = "";
let currentVideoId = null;
let heroIndex = 0;
let heroTimer = null;
let fakePlayTimer = null;

/* ---------- Helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.hidden = true; }, 3200);
}
function catalog() {
  const published = state.userVideos.filter(v => v.status === "published");
  return SEED_VIDEOS.concat(published);
}
function findVideo(id) {
  return catalog().concat(state.userVideos).find(v => v.id === id) || null;
}
function seriesList() {
  const map = new Map();
  catalog().filter(v => v.series && !v.isShort).forEach(v => {
    if (!map.has(v.series)) map.set(v.series, []);
    map.get(v.series).push(v);
  });
  map.forEach(list => list.sort((a, b) => a.part - b.part));
  return Array.from(map.entries()).map(([name, parts]) => ({ name, parts }));
}
function seriesParts(name) {
  const found = seriesList().find(s => s.name === name);
  return found ? found.parts : [];
}
function progressOf(id) { return state.progress[id] || { percent: 0, watched: false }; }
function videoFileUrl(url) {
  const u = String(url || "").trim();
  return /\.(mp4|webm|mov)(\?|#|$)/i.test(u) ? u : "";
}
function youtubeId(url) {
  if (!url) return null;
  const m = String(url).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : null;
}
/* Real uploads are stored as base64 text in the GitHub repo and decoded to Blob URLs */
const _b64Cache = {};
function assetUrl(url) {
  if (/^(localhost|127\.)/.test(location.hostname))
    return url.replace("https://raw.githubusercontent.com/mdeftikharuzzaman-star/-/main/", "");
  return url;
}
function loadB64(url, type) {
  const key = Array.isArray(url) ? url.join("|") : url;
  if (!_b64Cache[key]) {
    const urls = Array.isArray(url) ? url : [url];
    _b64Cache[key] = Promise.all(urls.map(u => fetch(assetUrl(u)).then(r => {
      if (!r.ok) throw new Error("asset " + r.status);
      return r.text();
    }))).then(parts => parts.join("")).then(t => {
      const bin = atob(t.replace(/\s/g, ""));
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([arr], { type }));
    });
  }
  return _b64Cache[key];
}
function loadB64Assets() {
  $$("img[data-b64src]").forEach(img => {
    if (img.dataset.loaded) return;
    img.dataset.loaded = "1";
    loadB64(img.dataset.b64src, img.dataset.b64src.includes(".png") ? "image/png" : "image/jpeg")
      .then(u => { img.src = u; })
      .catch(() => { img.dataset.loaded = ""; });
  });
}
function initialOf(name) { return (name || "?").trim().charAt(0) || "?"; }

/* ---------- Generated poster art (CSS/SVG, no copied images) ---------- */
function sceneArt(video, tall) {
  if (video.thumbB64 || video.thumb)
    return `<img class="thumb-img" ${video.thumb ? `src="${esc(video.thumb)}"` : ""} ${video.thumbB64 ? `data-b64src="${esc(video.thumbB64)}"` : ""} alt="${esc(video.title || "")}" loading="lazy">`;
  const h = video.hue != null ? video.hue : 348;
  const gid = "g" + Math.abs((video.id || "x").split("").reduce((a, c) => a + c.charCodeAt(0), 0)) + (tall ? "t" : "w");
  const W = tall ? 360 : 640, H = tall ? 640 : 360;
  const scenes = {
    lift: `<rect x="${W*0.38}" y="${H*0.14}" width="${W*0.24}" height="${H*0.86}" fill="rgba(0,0,0,.55)"/>
      <line x1="${W*0.5}" y1="${H*0.14}" x2="${W*0.5}" y2="${H}" stroke="hsl(${h},80%,65%)" stroke-width="3"/>
      <circle cx="${W*0.5}" cy="${H*0.09}" r="${H*0.045}" fill="#ffe9a8"/>
      <ellipse cx="${W*0.5}" cy="${H*0.62}" rx="${W*0.045}" ry="${H*0.16}" fill="rgba(0,0,0,.8)"/>
      <circle cx="${W*0.485}" cy="${H*0.52}" r="4" fill="#fff"/><circle cx="${W*0.515}" cy="${H*0.52}" r="4" fill="#fff"/>`,
    bus: `<rect x="${W*0.16}" y="${H*0.34}" width="${W*0.68}" height="${H*0.4}" rx="18" fill="rgba(0,0,0,.6)"/>
      ${[0,1,2,3].map(i => `<rect x="${W*(0.21+i*0.16)}" y="${H*0.41}" width="${W*0.11}" height="${H*0.16}" rx="6" fill="hsl(${h},70%,72%)" opacity="${i===2?0.95:0.35}"/>`).join("")}
      <circle cx="${W*0.3}" cy="${H*0.78}" r="${H*0.06}" fill="#0a0a0a"/><circle cx="${W*0.7}" cy="${H*0.78}" r="${H*0.06}" fill="#0a0a0a"/>
      <ellipse cx="${W*0.595}" cy="${H*0.5}" rx="${W*0.028}" ry="${H*0.075}" fill="rgba(0,0,0,.85)"/>`,
    pond: `<ellipse cx="${W*0.5}" cy="${H*0.86}" rx="${W*0.52}" ry="${H*0.24}" fill="hsl(${h},65%,30%)" opacity=".8"/>
      <path d="M0 ${H*0.72} Q ${W*0.25} ${H*0.6} ${W*0.5} ${H*0.72} T ${W} ${H*0.72} V${H} H0 Z" fill="rgba(0,0,0,.45)"/>
      ${[0.08,0.16,0.84,0.92].map(x => `<path d="M${W*x} ${H} Q ${W*(x+0.02)} ${H*0.4} ${W*(x-0.015)} ${H*0.18}" stroke="rgba(0,0,0,.75)" stroke-width="7" fill="none"/>`).join("")}
      <path d="M${W*0.44} ${H*0.8} q ${W*0.06} ${H*0.1} ${W*0.12} 0" stroke="#0a0a0a" stroke-width="9" fill="none" stroke-linecap="round"/>`,
    train: `<rect x="${W*0.08}" y="${H*0.42}" width="${W*0.84}" height="${H*0.3}" rx="14" fill="rgba(0,0,0,.62)"/>
      ${[0,1,2,3,4].map(i => `<rect x="${W*(0.14+i*0.16)}" y="${H*0.49}" width="${W*0.1}" height="${H*0.13}" rx="5" fill="hsl(${h},85%,68%)" opacity="${i===3?0.95:0.3}"/>`).join("")}
      <line x1="0" y1="${H*0.84}" x2="${W}" y2="${H*0.84}" stroke="rgba(255,255,255,.35)" stroke-width="4"/>
      <line x1="0" y1="${H*0.92}" x2="${W}" y2="${H*0.92}" stroke="rgba(255,255,255,.2)" stroke-width="4"/>
      <ellipse cx="${W*0.67}" cy="${H*0.56}" rx="${W*0.024}" ry="${H*0.06}" fill="rgba(0,0,0,.9)"/>`,
    house: `<path d="M${W*0.28} ${H} V${H*0.42} L${W*0.5} ${H*0.2} L${W*0.72} ${H*0.42} V${H} Z" fill="rgba(0,0,0,.68)"/>
      <rect x="${W*0.455}" y="${H*0.68}" width="${W*0.09}" height="${H*0.32}" fill="#0a0508"/>
      <rect x="${W*0.35}" y="${H*0.5}" width="${W*0.07}" height="${H*0.11}" fill="#ffe9a8" opacity=".9"/>
      <rect x="${W*0.58}" y="${H*0.5}" width="${W*0.07}" height="${H*0.11}" fill="#ffe9a8" opacity=".25"/>
      <path d="M${W*0.12} ${H} Q ${W*0.14} ${H*0.45} ${W*0.08} ${H*0.3} M${W*0.88} ${H} Q ${W*0.86} ${H*0.5} ${W*0.93} ${H*0.34}" stroke="rgba(0,0,0,.8)" stroke-width="8" fill="none"/>`,
    phone: `<rect x="${W*0.42}" y="${H*0.16}" width="${W*0.16}" height="${H*0.68}" rx="20" fill="rgba(0,0,0,.72)"/>
      <rect x="${W*0.445}" y="${H*0.24}" width="${W*0.11}" height="${H*0.46}" rx="8" fill="hsl(${h},75%,66%)" opacity=".85"/>
      <circle cx="${W*0.5}" cy="${H*0.4}" r="${H*0.055}" fill="rgba(0,0,0,.8)"/>
      <path d="M${W*0.62} ${H*0.3} q ${W*0.05} ${H*0.08} 0 ${H*0.16} M${W*0.68} ${H*0.24} q ${W*0.07} ${H*0.14} 0 ${H*0.28}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`
  };
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="hsl(${h},55%,26%)"/>
      <stop offset=".55" stop-color="hsl(${h},60%,13%)"/>
      <stop offset="1" stop-color="#07040a"/>
    </linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#${gid})"/>
    <path d="M${W*0.86} ${H*0.06} a${H*0.11} ${H*0.11} 0 1 0 ${H*0.07} ${H*0.16} a${H*0.13} ${H*0.13} 0 0 1 -${H*0.07} -${H*0.16}z" fill="#e8c476" opacity=".92"/>
    ${scenes[video.scene] || scenes.house}
    <ellipse cx="${W*0.5}" cy="${H*1.02}" rx="${W*0.62}" ry="${H*0.2}" fill="rgba(255,255,255,.07)"/>
  </svg>`;
}


/* ---------- Fear level (ভয়-মাত্রা) ---------- */
const FEAR_LEVELS = {
  "sat-tala-1":4,"sat-tala-2":4,"sat-tala-3":5,"shesh-bus-1":3,"shesh-bus-2":4,
  "pukur-1":4,"pukur-2":5,"station-1":3,"station-2":4,"jomidar-1":4,"jomidar-2":5,
  "phonecall-1":5,"phonecall-2":5
};
const FEAR_LABELS = ["","হালকা শিহরণ","একটু ভয়","মাঝারি ভয়","বেশ ভয়ংকর","ঘুম হারাম"];
function fearOf(v) { return v.fear || FEAR_LEVELS[v.id] || 3; }
function fearMeter(v) {
  const f = fearOf(v);
  const dots = [1,2,3,4,5].map(i =>
    `<span class="fear-dot ${i <= f ? "is-on" : ""}"></span>`).join("");
  return `<span class="fear-meter" title="ভয়-মাত্রা: ${FEAR_LABELS[f]} (${toBn(f)}/৫)" aria-label="ভয়-মাত্রা ${toBn(f)} বাই ৫, ${FEAR_LABELS[f]}">
    <span class="fear-label">ভয়</span>${dots}<span class="fear-text">${FEAR_LABELS[f]}</span></span>`;
}

/* ---------- Cards ---------- */
function partBadge(v) {
  return v.part ? `<span class="part-badge">পার্ট ${toBn(v.part)}</span>` : "";
}
function toBn(n) { return String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]); }

function videoCard(v) {
  const p = progressOf(v.id);
  return `<button class="video-card" data-watch="${esc(v.id)}" aria-label="${esc(v.title)}">
    <span class="thumb">${sceneArt(v, false)}<span class="hover-play" aria-hidden="true">▶</span>${partBadge(v)}
      ${v.status === "pending" ? `<span class="pending-badge">পর্যালোচনার অপেক্ষায়</span>` : ""}
      ${v.real ? `<span class="real-badge">● নতুন আসল আপলোড</span>` : ""}
      ${v.upcoming ? `<span class="upcoming-badge">আসছে শীঘ্রই</span>` : ""}
      <span class="duration">${esc(v.duration || "")}</span>
      ${p.percent > 0 ? `<span class="progress-track"><span class="progress-fill" style="display:block;width:${Math.min(100, p.percent)}%"></span></span>` : ""}
    </span>
    <span class="card-body" style="display:block">
      <span class="card-title">${esc(v.title)}</span>
      <span class="card-meta" style="display:block">${v.upcoming ? `আসছে শীঘ্রই${v.format ? " · " + esc(v.format) : ""}` : `${esc(v.views || "নতুন")} বার দেখা · ${esc(v.age || "এইমাত্র")}`}</span>
      ${fearMeter(v)}
      <span class="card-channel"><span class="avatar">${esc(initialOf(v.channel))}</span>${esc(v.channel || MAIN_CHANNEL)}</span>
    </span>
  </button>`;
}
function shortCard(v) {
  return `<button class="video-card short-card" data-watch="${esc(v.id)}" aria-label="${esc(v.title)}">
    <span class="thumb">${sceneArt(v, true)}<span class="hover-play" aria-hidden="true">▶</span><span class="duration">${esc(v.duration || "")}</span></span>
    <span class="card-body" style="display:block">
      <span class="card-title">${esc(v.title)}</span>
      <span class="card-meta" style="display:block">${esc(v.views || "নতুন")} বার দেখা</span>
    </span>
  </button>`;
}
function seriesCard(s) {
  const first = s.parts[0];
  const watched = s.parts.filter(p => progressOf(p.id).watched).length;
  const pct = s.parts.length ? Math.round(watched / s.parts.length * 100) : 0;
  const complete = s.parts.length >= 3;
  return `<button class="series-card" data-series="${esc(s.name)}" aria-label="${esc(s.name)} সিরিজ">
    <span class="thumb">${sceneArt(first, false)}<span class="hover-play" aria-hidden="true">▶</span>
      <span class="part-badge">${toBn(s.parts.length)}টি পার্ট</span>
      <span class="duration">${esc(catsOf(first)[0])}</span>
    </span>
    <span class="card-body" style="display:block">
      <span class="card-title">${esc(s.name)}</span>
      <span class="card-meta" style="display:block">${esc(first.premise || "")}</span>
      <span style="display:flex;gap:.5rem;align-items:center;margin-top:.6rem">
        <span class="status-pill">${complete ? "সম্পূর্ণ সিরিজ" : "চলমান সিরিজ"}</span>
        <span class="card-meta">${toBn(watched)}/${toBn(s.parts.length)} পার্ট দেখা</span>
      </span>
      <span class="series-progress" style="display:block"><span style="display:block;width:${pct}%"></span></span>
    </span>
  </button>`;
}

/* ---------- Hero carousel ---------- */
function renderHero() {
  const featured = FEATURED_IDS.map(findVideo).filter(Boolean);
  $("#heroSlides").innerHTML = featured.map((v, i) => `
    <article class="hero-slide ${i === heroIndex ? "is-active" : ""}" aria-hidden="${i !== heroIndex}">
      <div class="hero-art">${sceneArt(v, false)}</div>
      <div class="hero-shade"></div>
      <div class="hero-content">
        <div class="hero-badges">
          <span class="badge">${esc(catsOf(v)[0])}</span>
          ${v.part ? `<span class="badge badge-soft">পার্ট ${toBn(v.part)}</span>` : ""}
          <span class="badge badge-soft">${esc(v.duration)}</span>
          <span class="badge badge-fear">ভয়-মাত্রা ${toBn(fearOf(v))}/৫ · ${FEAR_LABELS[fearOf(v)]}</span>
        </div>
        <h1>${esc(v.series || v.title)}</h1>
        <p class="hero-premise">${esc(v.premise || v.description || "")}</p>
        <div class="hero-actions">
          <button class="btn btn-primary" data-watch="${esc(v.id)}">▶ এখনই দেখুন</button>
          ${v.series ? `<button class="btn btn-light" data-series="${esc(v.series)}">সিরিজ দেখুন</button>` : ""}
        </div>
      </div>
    </article>`).join("");
  $("#heroDots").innerHTML = featured.map((v, i) =>
    `<button class="hero-dot ${i === heroIndex ? "is-active" : ""}" data-hero-dot="${i}" aria-label="ফিচার্ড গল্প ${toBn(i + 1)}"></button>`).join("");
}
function heroGo(i) {
  const total = FEATURED_IDS.length;
  heroIndex = ((i % total) + total) % total;
  renderHero();
}
function heroAuto() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => heroGo(heroIndex + 1), 5000);
}

function setupHeroVideo() {
  const video = $("#heroVideo");
  if (!video) return;
  const saveData = navigator.connection && navigator.connection.saveData;
  if (REDUCED_MOTION || saveData) {
    video.removeAttribute("autoplay");
    video.pause();
    return; /* poster দেখাবে */
  }
  const tryPlay = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
  tryPlay();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) video.pause(); else tryPlay();
  });
  if (typeof IntersectionObserver !== "undefined") {
    new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) tryPlay(); else video.pause(); });
    }, { threshold: 0.15 }).observe(video);
  }
}

function setupHero() {
  const hero = $("#hero");
  $("#heroPrev").addEventListener("click", () => { heroGo(heroIndex - 1); heroAuto(); });
  $("#heroNext").addEventListener("click", () => { heroGo(heroIndex + 1); heroAuto(); });
  $("#heroDots").addEventListener("click", (e) => {
    const dot = e.target.closest("[data-hero-dot]");
    if (dot) { heroGo(Number(dot.dataset.heroDot)); heroAuto(); }
  });
  hero.addEventListener("mouseenter", () => clearInterval(heroTimer));
  hero.addEventListener("mouseleave", heroAuto);
  let startX = null;
  hero.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; clearInterval(heroTimer); }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (startX == null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) heroGo(heroIndex + (dx < 0 ? 1 : -1));
    startX = null; heroAuto();
  }, { passive: true });
  heroAuto();
}

/* ---------- Rendering: home ---------- */
function renderChips() {
  $("#categoryChips").innerHTML = CATEGORIES.map(c =>
    `<button class="chip ${c === activeCategory ? "is-active" : ""}" data-chip="${esc(c)}">${esc(c)}</button>`).join("");
}
const OLD_CATEGORY_MAP = { "ডিটেকটিভ হরর": "রহস্য", "গ্রামের গল্প": "ভূতের গল্প", "শহরের গল্প": "ভূতের গল্প", "সত্য ঘটনা": "হরর" };
function catsOf(v) {
  const raw = v.categories && v.categories.length ? v.categories : [v.category];
  return [...new Set(raw.map(c => OLD_CATEGORY_MAP[c] || c))];
}
/* onlySection: হোমে শুধু নির্দিষ্ট সেকশনেই দেখাবে; অন্য shelf/up-next/shuffle-এ নয়।
   সার্চ ও ক্যাটাগরি ফিল্টারে (filteredVideos) ইচ্ছে করেই রাখা হয়েছে। */
function inHomeShelves(v) { return !v.onlySection; }
function filteredVideos() {
  return catalog().filter(v => {
    const catOk = activeCategory === "সব" || catsOf(v).includes(activeCategory);
    const q = searchQuery.trim();
    const qOk = !q || (v.title + " " + (v.series || "") + " " + catsOf(v).join(" ") + " " + (v.tags || []).join(" ") + " " + (v.description || "") + " " + aliasesOf(v)).toLowerCase().includes(q.toLowerCase());
    return catOk && qOk;
  });
}
function renderHome() {
  renderHero();
  renderChips();
  const filtering = activeCategory !== "সব" || searchQuery.trim() !== "";
  $("#resultsSection").hidden = !filtering;
  $("#homeShelves").hidden = filtering;
  $("#moodSection").hidden = filtering;
  if (filtering) $("#becauseSection").hidden = true;
  if (filtering) {
    const list = filteredVideos();
    $("#resultsTitle").textContent = searchQuery.trim()
      ? `“${searchQuery.trim()}” — ${toBn(list.length)}টি ফলাফল`
      : `${activeCategory} — ${toBn(list.length)}টি গল্প`;
    $("#resultsGrid").innerHTML = list.map(v => v.isShort ? shortCard(v) : videoCard(v)).join("");
    $("#resultsEmpty").hidden = list.length > 0;
    setupReveal();
    return;
  }
  const all = catalog();
  const inProgress = all.filter(v => {
    const p = progressOf(v.id);
    return inHomeShelves(v) && p.percent > 0 && !p.watched;
  });
  $("#continueSection").hidden = inProgress.length === 0;
  $("#continueShelf").innerHTML = inProgress.map(videoCard).join("");

  const series = seriesList().filter(sr => sr.parts.some(inHomeShelves));
  $("#seriesGrid").innerHTML = series.slice(0, 6).map(seriesCard).join("");
  $("#allSeriesGrid").innerHTML = series.map(seriesCard).join("");

  const regular = all.filter(v => !v.isShort);
  const homeRegular = regular.filter(inHomeShelves);
  const todayUploads = homeRegular.filter(v => v.real || v.age === "আজ");
  $("#todayUploadShelf").innerHTML = (todayUploads.length ? todayUploads : homeRegular.slice(0, 4))
    .slice().sort((a, b) => (b.real ? 1 : 0) - (a.real ? 1 : 0)).map(videoCard).join("");
  const ghostStories = regular.filter(v =>
    v.section === "ভূতের গল্প" ||
    (v.format === "2D Animation" && catsOf(v).includes("ভূতের গল্প")));
  $("#ghostSection").hidden = ghostStories.length === 0;
  $("#ghostShelf").innerHTML = ghostStories.slice()
    .sort((a, b) => ((b.real || b.upcoming) ? 1 : 0) - ((a.real || a.upcoming) ? 1 : 0))
    .map(videoCard).join("");
  $("#allStoriesShelf").innerHTML = homeRegular.slice()
    .sort((a, b) => (b.real ? 1 : 0) - (a.real ? 1 : 0)).map(videoCard).join("");
  const shorts = all.filter(v => v.isShort);
  $("#shortsShelf").innerHTML = shorts.map(shortCard).join("");
  $("#allShortsGrid").innerHTML = shorts.map(shortCard).join("");
  renderNewSections();
  setupReveal();
}


/* ---------- New sections: today / coming soon / top 10 / poll / tiles ---------- */
const REDUCED_MOTION = typeof window !== "undefined" && window.matchMedia
  ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
let countdownTimer = null;

function parseViews(v) {
  const bn = { "০":0,"১":1,"২":2,"৩":3,"৪":4,"৫":5,"৬":6,"৭":7,"৮":8,"৯":9 };
  const txt = String(v.views || "").replace(/[০-৯]/g, d => bn[d]);
  const num = parseFloat(txt) || 0;
  if (txt.includes("লাখ")) return num * 100000;
  if (txt.includes("হাজার")) return num * 1000;
  return num;
}
function daySeed() {
  const now = new Date();
  return Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
}
function nextPremiere() {
  const target = new Date();
  target.setDate(target.getDate() + 1);
  target.setHours(21, 0, 0, 0); /* আগামীকাল রাত ৯টা */
  return target;
}
function renderComingSoon() {
  const regular = catalog().filter(v => !v.isShort && inHomeShelves(v));
  const v = regular.find(x => x.upcoming) || regular[(daySeed() + 3) % regular.length];
  $("#comingSoon").innerHTML = `
    <div class="panel coming-panel">
      <p class="eyebrow">আসছে শীঘ্রই</p>
      <h2 class="duo-title">${esc(v ? (v.upcoming ? v.title : v.series || v.title) : "নতুন গল্প")}</h2>
      <p class="card-meta">${v && v.upcoming ? "ভিডিও তৈরি হচ্ছে — শীঘ্রই আসছে। তৈরি থাকুন…" : "পরের পর্ব আসছে আগামীকাল রাত ৯টায়। তৈরি থাকুন…"}</p>
      <div class="countdown" id="countdownTimer" role="timer" aria-label="পরের গল্প আসতে বাকি সময়">
        <span class="cd-box"><strong data-cd="h">--</strong><small>ঘণ্টা</small></span>
        <span class="cd-box"><strong data-cd="m">--</strong><small>মিনিট</small></span>
        <span class="cd-box"><strong data-cd="s">--</strong><small>সেকেন্ড</small></span>
      </div>
      ${v ? `<button class="btn btn-ghost" data-watch="${esc(v.id)}">${v.upcoming ? "গল্পটা সম্পর্কে জানুন" : "আগের পর্ব দেখে নিন"}</button>` : ""}
    </div>`;
  startCountdown();
}
function startCountdown() {
  clearInterval(countdownTimer);
  const tick = () => {
    const box = $("#countdownTimer");
    if (!box) { clearInterval(countdownTimer); return; }
    let diff = Math.max(0, nextPremiere() - new Date());
    const h = Math.floor(diff / 3600000), m = Math.floor(diff % 3600000 / 60000), sec = Math.floor(diff % 60000 / 1000);
    const set = (k, val) => { const el = box.querySelector(`[data-cd="${k}"]`); if (el) el.textContent = toBn(String(val).padStart(2, "0")); };
    set("h", h); set("m", m); set("s", sec);
  };
  tick();
  countdownTimer = setInterval(tick, 1000);
}
const CATEGORY_TILES = [
  { name: "ভূতের গল্প", icon: "☾", hue: 160, line: "নিশির ডাক আর পুরনো বাড়ি" },
  { name: "হরর", icon: "◉", hue: 348, line: "ঘুম হারাম করা ভয়" },
  { name: "রহস্য", icon: "⌕", hue: 262, line: "শেষে টুইস্ট, উত্তর শেষ দৃশ্যে" },
  { name: "2D Animation", icon: "▶", hue: 160, line: "হাতে-আঁকা ধাঁচের ভূতের গল্প" }
];
function renderCategoryTiles() {
  $("#categoryTiles").innerHTML = CATEGORY_TILES.map(t => {
    const count = catalog().filter(v => catsOf(v).includes(t.name)).length;
    return `<button class="category-tile" data-chip-link="${esc(t.name)}"
      style="--tile-hue:${t.hue}" aria-label="${esc(t.name)} গল্প দেখুন">
      <span class="tile-icon" aria-hidden="true">${t.icon}</span>
      <span class="tile-name">${esc(t.name)}</span>
      <span class="tile-line">${esc(t.line)} · ${toBn(count)}টি গল্প</span>
    </button>`;
  }).join("");
}

/* ---------- Mood slider / Because you watched / Shuffle / Suggestions ---------- */
function renderMood() {
  const mood = state.mood || 3;
  $("#moodSection").innerHTML = `
    <div class="panel mood-panel">
      <div class="mood-text">
        <p class="eyebrow">মুড অনুযায়ী ব্রাউজ</p>
        <h2 class="duo-title">আজ রাতে কতটা ভয় চাও?</h2>
        <p class="card-meta" id="moodLabel">ভয়-মাত্রা ${toBn(mood)}/৫ — ${FEAR_LABELS[mood]}</p>
      </div>
      <div class="mood-controls">
        <input type="range" id="moodRange" min="1" max="5" step="1" value="${mood}"
               aria-label="ভয়ের মাত্রা বাছাই করুন">
        <div class="mood-scale" aria-hidden="true"><span>হালকা</span><span>ঘুম হারাম</span></div>
        <div class="mood-actions">
          <button class="btn btn-primary" id="moodGo">এই মাত্রার গল্প দেখাও</button>
          <button class="btn btn-ghost" id="shuffleBtn">🎲 আমাকে ভয় দেখাও</button>
        </div>
      </div>
    </div>`;
  const range = $("#moodRange");
  range.addEventListener("input", () => {
    state.mood = Number(range.value); saveState();
    $("#moodLabel").textContent = `ভয়-মাত্রা ${toBn(state.mood)}/৫ — ${FEAR_LABELS[state.mood]}`;
  });
  $("#moodGo").addEventListener("click", () => {
    const list = catalog().filter(v => !v.isShort && inHomeShelves(v) && fearOf(v) >= state.mood)
      .sort((a, b) => fearOf(b) - fearOf(a));
    $("#resultsSection").hidden = false;
    $("#homeShelves").hidden = true;
    $("#moodSection").hidden = true;
    $("#becauseSection").hidden = true;
    $("#resultsTitle").textContent = `ভয়-মাত্রা ${toBn(state.mood)}+ — ${toBn(list.length)}টি গল্প`;
    $("#resultsGrid").innerHTML = list.map(videoCard).join("");
    $("#resultsEmpty").hidden = list.length > 0;
    $("#resultsSection").scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth" });
    setupReveal();
  });
  $("#shuffleBtn").addEventListener("click", shuffleStory);
}
function shuffleStory() {
  const pool = catalog().filter(v => !v.isShort && inHomeShelves(v));
  if (!pool.length) return;
  const v = pool[Math.floor(Math.random() * pool.length)];
  toast(`আজকের ভয়: ${v.series || v.title}`);
  openWatch(v.id);
}
function renderBecause() {
  const last = state.lastWatchedId ? findVideo(state.lastWatchedId) : null;
  const watchedIds = Object.keys(state.progress).filter(id => state.progress[id].watched);
  const seed = last || (watchedIds.length ? findVideo(watchedIds[watchedIds.length - 1]) : null);
  const section = $("#becauseSection");
  if (!seed) { section.hidden = true; return; }
  const recs = catalog().filter(v => !v.isShort && inHomeShelves(v) && v.id !== seed.id &&
    (v.category === seed.category || Math.abs(fearOf(v) - fearOf(seed)) <= 1))
    .sort((a, b) => (b.category === seed.category) - (a.category === seed.category))
    .slice(0, 10);
  if (!recs.length) { section.hidden = true; return; }
  section.hidden = false;
  $("#becauseTitle").textContent = `কারণ তুমি দেখেছ “${seed.series || seed.title}”…`;
  $("#becauseShelf").innerHTML = recs.map(videoCard).join("");
}

/* Banglish search aliases */
const BANGLISH = {
  "launch":"shesh launch tero number ticket launch bhut horror rohosso sadarghat arif surma",
  "sat-tala":"sat tala lift building guard", "shesh-bus":"shesh bus jatri",
  "pukur":"pukur parer dak nishi gram", "station":"bondho station whistle train",
  "jomidar":"purono jomidarbari ayna bari", "phonecall":"raat tintar phone call sotti ghotona",
  "bish-taka":"bish taka recharge khata pata sumon sakib phone call 2d animation",
  "short":"shorts choto bhoy"
};
function aliasesOf(v) {
  const key = Object.keys(BANGLISH).find(k => (v.id || "").startsWith(k));
  return (key ? BANGLISH[key] : "") + " bhut bhoot deadzone dead zone horror golpo";
}
function renderSearchSuggestions() {
  const names = new Set();
  catalog().forEach(v => { names.add(v.title); if (v.series) names.add(v.series); catsOf(v).forEach(c => names.add(c)); });
  ["bhut","bhoot","nishi","lift","station","jomidarbari","phone call","sotti ghotona","launch","লঞ্চ","তেরো নম্বর টিকিট"].forEach(n=>names.add(n));
  $("#searchSuggestions").innerHTML =
    Array.from(names).map(n => `<option value="${esc(n)}"></option>`).join("");
}
function setupKeyboard() {
  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select" || e.target.isContentEditable;
    if (typing) return;
    if (e.key === "/") {
      e.preventDefault();
      const input = window.innerWidth < 760 ? $("#searchInputMobile") : $("#searchInput");
      input.focus();
    } else if (e.key === "ArrowRight" && $("#view-home").classList.contains("is-active")) {
      heroGo(heroIndex + 1); heroAuto();
    } else if (e.key === "ArrowLeft" && $("#view-home").classList.contains("is-active")) {
      heroGo(heroIndex - 1); heroAuto();
    } else if (e.key.toLowerCase() === "r") {
      shuffleStory();
    }
  });
}

function renderNewSections() {
  renderMood();
  renderBecause();
  renderSearchSuggestions();
  renderComingSoon();
  renderCategoryTiles();
}

/* ---------- Atmosphere: reveal, typing, particles, lightning, torch, intro ---------- */
let revealObserver = null;
function setupReveal() {
  loadB64Assets();
  const els = $$(".shelf-wrap, .today-banner, .category-tile, .panel");
  if (REDUCED_MOTION || typeof IntersectionObserver === "undefined") {
    els.forEach(el => el.classList.add("is-revealed"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-revealed"); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
  }
  els.forEach(el => { if (!el.classList.contains("is-revealed")) { el.classList.add("reveal"); revealObserver.observe(el); } });
}
const TAGLINES = [
  "প্রতি রাতে নতুন ভয়…",
  "যে গল্প শুনলে ঘুম আসে না।",
  "রহস্যের শেষটা জানতে হলে দেখতেই হবে।",
  "আলো নিভিয়ে, হেডফোন লাগিয়ে দেখুন।"
];
function setupTyping() {
  const el = $("#typingText");
  if (!el) return;
  if (REDUCED_MOTION) { el.textContent = TAGLINES[0]; return; }
  let line = 0, pos = 0, deleting = false;
  const step = () => {
    const text = TAGLINES[line];
    pos += deleting ? -1 : 1;
    el.textContent = text.slice(0, pos);
    let wait = deleting ? 32 : 68;
    if (!deleting && pos === text.length) { deleting = true; wait = 2100; }
    else if (deleting && pos === 0) { deleting = false; line = (line + 1) % TAGLINES.length; wait = 420; }
    setTimeout(step, wait);
  };
  step();
}
function setupParticles() {
  const box = $("#heroParticles");
  if (!box || REDUCED_MOTION) return;
  let html = "";
  for (let i = 0; i < 22; i++) {
    const left = Math.round(Math.random() * 100);
    const size = (2 + Math.random() * 3).toFixed(1);
    const dur = (7 + Math.random() * 9).toFixed(1);
    const delay = (-Math.random() * 12).toFixed(1);
    html += `<span class="particle" style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s"></span>`;
  }
  box.innerHTML = html;
}
function setupLightning() {
  const el = $("#lightning");
  if (!el || REDUCED_MOTION) return;
  const flash = () => {
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
    setTimeout(flash, 9000 + Math.random() * 14000);
  };
  setTimeout(flash, 6000 + Math.random() * 6000);
}
function setupTorch() {
  const el = $("#torch");
  if (!el || REDUCED_MOTION) return;
  if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  let raf = null;
  document.addEventListener("mousemove", (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      el.classList.add("is-on");
      raf = null;
    });
  }, { passive: true });
  document.addEventListener("mouseleave", () => el.classList.remove("is-on"));
}
function setupIntro() {
  const el = $("#intro");
  if (!el) return;
  const hide = () => { el.classList.add("is-done"); setTimeout(() => el.remove(), 450); };
  if (REDUCED_MOTION) { el.remove(); return; }
  el.addEventListener("click", hide);
  setTimeout(hide, 950);
}
function setupAtmosphere() {
  setupIntro();
  setupTyping();
  setupParticles();
  setupLightning();
  setupTorch();
}

/* ---------- Navigation ---------- */
function showView(name) {
  $$(".view").forEach(v => v.classList.toggle("is-active", v.id === "view-" + name));
  $$(".menu-link").forEach(b => b.classList.toggle("is-active", b.dataset.nav === name));
  $$(".bottom-link").forEach(b => b.classList.toggle("is-active", b.dataset.nav === name));
  stopFakePlay();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function goNav(name) {
  if (name === "search") {
    showView("home");
    const input = window.innerWidth <= 820 ? $("#searchInputMobile") : $("#searchInput");
    setTimeout(() => input.focus(), 80);
    return;
  }
  if (name === "library") renderLibrary();
  if (name === "studio") renderStudio();
  if (name === "home" || name === "series" || name === "shorts") renderHome();
  showView(name);
}

/* ---------- Series detail ---------- */
function openSeries(name) {
  const parts = seriesParts(name);
  if (!parts.length) return;
  const first = parts[0];
  const nextUnwatched = parts.find(p => !progressOf(p.id).watched) || parts[0];
  const watchedCount = parts.filter(p => progressOf(p.id).watched).length;
  $("#seriesDetail").innerHTML = `
    <div class="series-hero">
      <div class="thumb">${sceneArt(first, false)}<span class="part-badge">${toBn(parts.length)}টি পার্ট</span></div>
      <div>
        <p class="eyebrow">${esc(catsOf(first)[0])} · সিরিজ</p>
        <h1>${esc(name)}</h1>
        <p>${esc(first.premise || "")}</p>
        <div class="series-facts">
          <span class="status-pill">${parts.length >= 3 ? "সম্পূর্ণ সিরিজ" : "চলমান সিরিজ"}</span>
          <span class="status-pill">${toBn(parts.length)}টি পার্ট</span>
          <span class="status-pill">${toBn(watchedCount)}/${toBn(parts.length)} দেখা হয়েছে</span>
        </div>
        <button class="btn btn-primary" data-watch="${esc(nextUnwatched.id)}">
          ▶ ${watchedCount ? "যেখানে থেমেছিলেন, সেখান থেকে দেখুন" : "পার্ট ১ থেকে শুরু করুন"}
        </button>
      </div>
    </div>
    <h2 style="font-size:1.4rem">সব পার্ট</h2>
    <div class="episode-list">
      ${parts.map(p => {
        const pr = progressOf(p.id);
        return `<button class="episode-row ${pr.watched ? "is-watched" : ""}" data-watch="${esc(p.id)}">
          <span class="episode-num">${pr.watched ? "✓" : toBn(p.part)}</span>
          <span><strong>পার্ট ${toBn(p.part)} — ${esc(p.title.split("—").slice(1).join("—").trim() || p.title)}</strong>
          <span class="card-meta" style="display:block">${esc(p.duration)} · ${esc(p.views || "নতুন")} বার দেখা · ${esc(p.age || "")}${pr.watched ? " · দেখা হয়েছে" : ""}</span></span>
          <span aria-hidden="true">▶</span>
        </button>`;
      }).join("")}
    </div>`;
  showView("series-detail");
  loadB64Assets();
}

/* ---------- Watch ---------- */
function stopFakePlay() {
  if (fakePlayTimer) { clearInterval(fakePlayTimer); fakePlayTimer = null; }
}
function openWatch(id) {
  const v = findVideo(id);
  if (!v) return;
  currentVideoId = id;
  state.lastWatchedId = id; saveState();
  const parts = v.series ? seriesParts(v.series) : [];
  const nextPart = parts.find(p => p.part === (v.part || 0) + 1) || null;
  const others = catalog().filter(x => x.id !== v.id && !x.isShort && inHomeShelves(x));
  const upNext = (nextPart ? [nextPart] : []).concat(
    others.filter(x => x.id !== (nextPart && nextPart.id) && x.category === v.category),
    others.filter(x => x.category !== v.category)
  ).slice(0, 6);
  const vf = videoFileUrl(v.youtube);
  const liked = !!state.likes[v.id];
  const saved = !!state.saves[v.id];
  const subscribed = !!state.subscriptions[v.channel];
  const p = progressOf(v.id);

  $("#watchWrap").innerHTML = `
  <div class="watch-layout">
    <div>
      <div class="player" id="playerBox">
        ${(v.videoSrc || v.videoB64)
          ? `<video id="realPlayer" ${v.thumb ? `poster="${esc(v.thumb)}"` : ""} controls playsinline preload="metadata" style="width:100%;height:100%;background:#000"></video>
             <div class="player-loading" id="playerLoading" hidden>ভিডিও লোড হচ্ছে…</div>`
          : v.upcoming
          ? `<div class="player-poster">${sceneArt(v, false)}</div>
             <div class="player-coming" role="status">
               <span class="upcoming-badge upcoming-badge--static">আসছে শীঘ্রই</span>
               <p>ভিডিও তৈরি হচ্ছে — তৈরি হলেই এই পেজেই দেখা যাবে।</p>
             </div>`
          : vf
          ? `<video src="${esc(vf)}" controls playsinline preload="metadata" style="width:100%;height:100%;background:#000"></video>`
          : `<div class="player-poster">${sceneArt(v, false)}</div>
             <button class="play-overlay" id="fakePlayBtn" aria-label="ভিডিও চালান">
               <span class="play-circle" id="playIcon">▶</span>
             </button>
             <div class="player-bar">
               <span id="playStateLabel">${p.watched ? "আবার দেখুন" : "দেখা শুরু করুন"}</span>
               <span class="progress-track"><span class="progress-fill" id="fakeProgress" style="display:block;width:${p.percent || 0}%"></span></span>
               <span>${esc(v.duration || "")}</span>
             </div>`}
      </div>
      <h1 class="watch-title">${esc(v.title)}${v.part ? ` <span class="badge">পার্ট ${toBn(v.part)}</span>` : ""}</h1>
      <p class="watch-meta">${v.upcoming ? "আসছে শীঘ্রই" : `${esc(v.views || "নতুন")} বার দেখা · ${esc(v.age || "এইমাত্র")}`} · ${esc(catsOf(v).join(", "))} · ভয়-মাত্রা ${toBn(fearOf(v))}/৫ (${FEAR_LABELS[fearOf(v)]})${v.status === "pending" ? " · পর্যালোচনার অপেক্ষায়" : ""}</p>
      <div class="action-row">
        <button class="action-btn ${liked ? "is-on" : ""}" id="likeBtn">♥ লাইক</button>
        <button class="action-btn ${saved ? "is-on" : ""}" id="saveBtn">🔖 সেভ করুন</button>
        <button class="action-btn" id="shareBtn">↗ শেয়ার</button>
        ${v.series ? `<button class="action-btn" data-series="${esc(v.series)}">☰ সিরিজের সব পার্ট</button>` : ""}
      </div>
      <div class="channel-row">
        <span class="avatar">${esc(initialOf(v.channel))}</span>
        <div><strong>${esc(v.channel || MAIN_CHANNEL)}</strong>
          <div class="card-meta">বাংলা হরর অ্যানিমেশন গল্প</div></div>
        <span class="spacer"></span>
        <button class="btn ${subscribed ? "btn-ghost" : "btn-primary"}" id="subscribeBtn">
          ${subscribed ? "সাবস্ক্রাইব করা আছে ✓" : "সাবস্ক্রাইব করুন"}
        </button>
      </div>
      <div class="description">${esc(v.description || v.premise || "")}${v.tags && v.tags.length ? `<div class="tag-row">${v.tags.map(t => `<span class="tag-chip">#${esc(t)}</span>`).join("")}</div>` : ""}</div>
      ${nextPart ? `<div class="next-part-cta">
        <button class="btn btn-primary" data-watch="${esc(nextPart.id)}">পরের পার্ট দেখুন — পার্ট ${toBn(nextPart.part)} ›</button>
      </div>` : ""}
      ${parts.length ? `<h2 style="font-size:1.3rem;margin-top:1.6rem">${esc(v.series)} — সব পার্ট</h2>
      <div class="episode-list">
        ${parts.map(ep => {
          const pr = progressOf(ep.id);
          return `<button class="episode-row ${ep.id === v.id ? "is-current" : ""} ${pr.watched ? "is-watched" : ""}" data-watch="${esc(ep.id)}">
            <span class="episode-num">${pr.watched ? "✓" : toBn(ep.part)}</span>
            <span><strong>পার্ট ${toBn(ep.part)}</strong>
            <span class="card-meta" style="display:block">${esc(ep.title)} · ${esc(ep.duration)}</span></span>
            <span aria-hidden="true">${ep.id === v.id ? "●" : "▶"}</span>
          </button>`;
        }).join("")}
      </div>` : ""}
    </div>
    <aside class="upnext">
      <h2>এরপর দেখুন</h2>
      <div class="upnext-list">
        ${upNext.map(x => `
          <button class="upnext-item" data-watch="${esc(x.id)}">
            <span class="thumb">${sceneArt(x, false)}${partBadge(x)}<span class="duration">${esc(x.duration || "")}</span></span>
            <span class="card-body">
              <span class="card-title">${esc(x.title)}</span>
              <span class="card-meta" style="display:block">${esc(x.channel || MAIN_CHANNEL)} · ${esc(x.views || "নতুন")} বার দেখা</span>
            </span>
          </button>`).join("")}
      </div>
    </aside>
  </div>`;
  showView("watch");
  loadB64Assets();
  if (v.videoSrc || v.videoB64) {
    const player = $("#realPlayer");
    if (!v.thumb && v.thumbB64) loadB64(v.thumbB64, "image/jpeg").then(u => { player.poster = u; }).catch(() => {});
    const playNow = () => { const pr = player.play(); if (pr && pr.catch) pr.catch(() => {}); };
    const loadFromChunks = () => {
      const l = $("#playerLoading");
      if (l) { l.hidden = false; l.textContent = "ভিডিও লোড হচ্ছে…"; }
      loadB64(v.videoB64, "video/mp4").then(u => {
        player.src = u;
        if (l) l.remove();
        playNow();
      }).catch(() => {
        if (l) l.textContent = "ভিডিও লোড হয়নি — ইন্টারনেট চেক করে আবার চেষ্টা করুন";
      });
    };
    if (v.videoSrc) {
      /* আগে সরাসরি ফাইল (stream হয়, দ্রুত শুরু); ফাইল না থাকলে chunk fallback */
      if (v.videoB64) player.addEventListener("error", loadFromChunks, { once: true });
      player.src = v.videoSrc;
      playNow();
    } else {
      loadFromChunks();
    }
  }

  $("#likeBtn").addEventListener("click", () => {
    state.likes[v.id] = !state.likes[v.id]; saveState(); openWatch(v.id);
  });
  $("#saveBtn").addEventListener("click", () => {
    state.saves[v.id] = !state.saves[v.id]; saveState();
    toast(state.saves[v.id] ? "লাইব্রেরিতে সেভ হয়েছে" : "সেভ সরিয়ে দেওয়া হয়েছে");
    openWatch(v.id);
  });
  $("#subscribeBtn").addEventListener("click", () => {
    state.subscriptions[v.channel] = !state.subscriptions[v.channel]; saveState();
    toast(state.subscriptions[v.channel] ? `${v.channel} সাবস্ক্রাইব হয়েছে` : "সাবস্ক্রিপশন বাতিল হয়েছে");
    openWatch(v.id);
  });
  $("#shareBtn").addEventListener("click", async () => {
    const shareData = { title: v.title, text: `${v.title} — DEAD ZONE-এ দেখুন`, url: location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else { await navigator.clipboard.writeText(location.href); toast("লিংক কপি হয়েছে"); }
    } catch (e) { /* user cancelled */ }
  });
  const fakeBtn = $("#fakePlayBtn");
  if (fakeBtn) {
    fakeBtn.addEventListener("click", () => {
      if (fakePlayTimer) {
        stopFakePlay();
        $("#playIcon").textContent = "▶";
        $("#playStateLabel").textContent = "থামানো হয়েছে";
        return;
      }
      $("#playIcon").textContent = "❚❚";
      $("#playStateLabel").textContent = "চলছে… (ডেমো প্লেয়ার)";
      let pct = progressOf(v.id).percent || 0;
      if (pct >= 100) pct = 0;
      fakePlayTimer = setInterval(() => {
        pct = Math.min(100, pct + 2);
        const bar = $("#fakeProgress");
        if (bar) bar.style.width = pct + "%";
        state.progress[v.id] = { percent: pct, watched: pct >= 90 };
        saveState();
        if (pct >= 100) {
          stopFakePlay();
          toast("গল্প শেষ! পরের পার্ট থাকলে নিচে পাবেন।");
          openWatch(v.id);
        }
      }, 400);
    });
  }
}

/* ---------- Modal ---------- */
function openModal(title, bodyHtml) {
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = bodyHtml;
  $("#modalBackdrop").hidden = false;
}
function closeModal() { $("#modalBackdrop").hidden = true; }

/* ---------- Auth / account (browser-local demo, no passwords) ---------- */
function renderAuth() {
  const area = $("#authArea");
  if (state.profile) {
    area.innerHTML = `<button class="profile-chip" id="profileBtn">
      <span class="avatar">${esc(initialOf(state.channel ? state.channel.name : state.profile.name))}</span>
      <span>${esc(state.channel ? state.channel.name : state.profile.name)}</span>
    </button>`;
    $("#profileBtn").addEventListener("click", openProfileMenu);
  } else {
    area.innerHTML = `
      <button class="btn btn-ghost" id="loginBtn">লগইন</button>
      <button class="btn btn-primary" id="signupBtn">অ্যাকাউন্ট তৈরি করুন</button>`;
    $("#loginBtn").addEventListener("click", () => openAuthForm(false));
    $("#signupBtn").addEventListener("click", () => openAuthForm(true));
  }
}
function openAuthForm(isSignup) {
  openModal(isSignup ? "অ্যাকাউন্ট তৈরি করুন" : "লগইন করুন", `
    <form class="form-grid" id="authForm">
      <label>আপনার নাম
        <input name="name" required placeholder="যেমন: রাহাত হোসেন" value="${esc(state.profile ? state.profile.name : "")}">
      </label>
      ${isSignup ? `
      <label>চ্যানেলের নাম
        <input name="channel" required placeholder="যেমন: রাতের গল্পঘর" value="${esc(state.channel ? state.channel.name : "")}">
      </label>
      <label>চ্যানেল সম্পর্কে (ছোট করে)
        <textarea name="bio" rows="2" placeholder="আপনার চ্যানেলে কী ধরনের গল্প থাকবে?">${esc(state.channel ? state.channel.bio || "" : "")}</textarea>
      </label>` : ""}
      <p class="demo-note" style="margin:0">ডেমো সংস্করণে পাসওয়ার্ড লাগে না এবং কিছুই সার্ভারে যায় না — তথ্য শুধু এই ব্রাউজারে থাকে। আসল সংস্করণে নিরাপদ লগইন থাকবে।</p>
      <button class="btn btn-primary" type="submit">${isSignup ? "অ্যাকাউন্ট ও চ্যানেল তৈরি করুন" : "লগইন করুন"}</button>
    </form>`);
  $("#authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.profile = { name: String(fd.get("name")).trim() };
    if (isSignup) {
      state.channel = {
        name: String(fd.get("channel")).trim(),
        bio: String(fd.get("bio") || "").trim()
      };
    } else if (!state.channel) {
      state.channel = { name: state.profile.name, bio: "" };
    }
    saveState(); renderAuth(); closeModal();
    toast(isSignup ? "অ্যাকাউন্ট ও চ্যানেল তৈরি হয়েছে!" : "স্বাগতম ফিরে আসায়!");
  });
}
function openProfileMenu() {
  const ch = state.channel || { name: state.profile.name, bio: "" };
  openModal(ch.name, `
    <div class="form-grid">
      <button class="btn btn-ghost" id="menuChannel">আমার চ্যানেল</button>
      <button class="btn btn-ghost" id="menuStudio">আমার ভিডিও ও স্টুডিও</button>
      <button class="btn btn-ghost" id="menuLibrary">লাইব্রেরি</button>
      <button class="btn btn-ghost" id="menuLogout">লগআউট</button>
    </div>`);
  $("#menuChannel").addEventListener("click", () => { closeModal(); openChannel(ch.name); });
  $("#menuStudio").addEventListener("click", () => { closeModal(); goNav("studio"); });
  $("#menuLibrary").addEventListener("click", () => { closeModal(); goNav("library"); });
  $("#menuLogout").addEventListener("click", () => {
    state.profile = null; saveState(); renderAuth(); closeModal();
    toast("লগআউট হয়েছে");
  });
}

/* ---------- Channel ---------- */
function openChannel(name) {
  const mine = catalog().filter(v => v.channel === name);
  const isMine = state.channel && state.channel.name === name;
  const bio = isMine && state.channel.bio ? state.channel.bio : "বাংলা হরর অ্যানিমেশন গল্পের চ্যানেল।";
  $("#channelWrap").innerHTML = `
    <div class="channel-hero">
      <span class="avatar">${esc(initialOf(name))}</span>
      <div style="flex:1;min-width:220px">
        <h1 style="font-size:clamp(1.6rem,4vw,2.4rem)">${esc(name)}</h1>
        <p class="card-meta">${esc(bio)}</p>
        <p class="card-meta">${toBn(mine.length)}টি ভিডিও</p>
      </div>
      ${isMine
        ? `<button class="btn btn-primary" data-nav="studio">স্টুডিও খুলুন</button>`
        : `<button class="btn ${state.subscriptions[name] ? "btn-ghost" : "btn-primary"}" id="channelSubBtn">
             ${state.subscriptions[name] ? "সাবস্ক্রাইব করা আছে ✓" : "সাবস্ক্রাইব করুন"}</button>`}
    </div>
    ${mine.length
      ? `<div class="video-grid">${mine.map(v => v.isShort ? shortCard(v) : videoCard(v)).join("")}</div>`
      : `<p class="empty-note">এই চ্যানেলে এখনো কোনো প্রকাশিত ভিডিও নেই।</p>`}`;
  showView("channel");
  const sub = $("#channelSubBtn");
  if (sub) sub.addEventListener("click", () => {
    state.subscriptions[name] = !state.subscriptions[name]; saveState(); openChannel(name);
  });
}

/* ---------- Library ---------- */
function renderLibrary() {
  const saved = catalog().filter(v => state.saves[v.id]);
  const liked = catalog().filter(v => state.likes[v.id]);
  const inProgress = catalog().filter(v => {
    const p = progressOf(v.id); return p.percent > 0 && !p.watched;
  });
  const block = (title, list) => list.length ? `
    <section class="shelf-wrap" style="padding-left:0;padding-right:0">
      <div class="shelf-head"><h2>${title}</h2></div>
      <div class="video-grid">${list.map(v => v.isShort ? shortCard(v) : videoCard(v)).join("")}</div>
    </section>` : "";
  $("#libraryContent").innerHTML =
    (block("যেখানে থেমেছিলেন", inProgress) + block("সেভ করা গল্প", saved) + block("লাইক করা গল্প", liked)) ||
    `<p class="empty-note">লাইব্রেরি এখনো খালি। কোনো গল্প সেভ বা লাইক করলে এখানে পাবেন।</p>`;
}

/* ---------- Upload / Studio ---------- */
function requireAccount(next) {
  if (state.profile && state.channel) { next(); return; }
  openAuthForm(true);
  toast("আপলোডের আগে অ্যাকাউন্ট ও চ্যানেল তৈরি করুন");
}
function openUploadForm(editing) {
  requireAccount(() => {
    const v = editing || {};
    openModal(editing ? "ভিডিও সম্পাদনা করুন" : "নতুন ভিডিও আপলোড করুন", `
    <form class="form-grid" id="uploadForm">
      <label>ভিডিওর শিরোনাম
        <input name="title" required placeholder="যেমন: পুরনো বাড়ির শেষ ঘর" value="${esc(v.title || "")}">
      </label>
      <div class="form-2col">
        <label>ক্যাটাগরি
          <select name="category">${CATEGORIES.slice(1).map(c =>
            `<option ${v.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>
        </label>
        <label>দৈর্ঘ্য
          <input name="duration" placeholder="যেমন: ৫:৩০" value="${esc(v.duration || "")}">
        </label>
      </div>
      <div class="form-2col">
        <label>সিরিজের নাম (থাকলে)
          <input name="series" placeholder="যেমন: পুরনো বাড়ি" value="${esc(v.series || "")}">
        </label>
        <label>পার্ট নম্বর
          <input name="part" type="number" min="0" max="99" placeholder="১" value="${v.part || ""}">
        </label>
      </div>
      <label>ভিডিও ফাইলের লিংক (নিজের স্টোরেজের MP4/WebM, দিলে সাইটেই চলবে)
        <input name="youtube" type="url" placeholder="https://…/video.mp4" value="${esc(v.youtube || "")}">
      </label>
      <label>বিবরণ
        <textarea name="description" rows="3" placeholder="গল্পটা সম্পর্কে দুই-তিন লাইন…">${esc(v.description || "")}</textarea>
      </label>
      <label style="display:flex;gap:.6rem;align-items:center;font-weight:500">
        <input type="checkbox" name="isShort" style="width:auto;min-height:auto" ${v.isShort ? "checked" : ""}>
        এটি একটি Shorts (খাড়া ভিডিও)
      </label>
      <p class="demo-note" style="margin:0">আপলোডের পর ভিডিওটি “পর্যালোচনার অপেক্ষায়” থাকবে। স্টুডিও থেকে অনুমোদন দিলেই সাইটে প্রকাশ হবে।</p>
      <button class="btn btn-primary" type="submit">${editing ? "পরিবর্তন সেভ করুন" : "আপলোড করুন"}</button>
    </form>`);
    $("#uploadForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const scenes = ["house", "lift", "pond", "bus", "train", "phone"];
      const data = {
        title: String(fd.get("title")).trim(),
        category: String(fd.get("category")),
        duration: String(fd.get("duration") || "৫:০০").trim(),
        series: String(fd.get("series") || "").trim(),
        part: Number(fd.get("part") || 0),
        youtube: String(fd.get("youtube") || "").trim(),
        description: String(fd.get("description") || "").trim(),
        premise: String(fd.get("description") || "").trim().slice(0, 140),
        isShort: !!fd.get("isShort"),
        channel: state.channel.name,
        views: "নতুন", age: "এইমাত্র"
      };
      if (editing) {
        Object.assign(editing, data);
        toast("পরিবর্তন সেভ হয়েছে");
      } else {
        state.userVideos.unshift(Object.assign({
          id: "user-" + Date.now(),
          status: "pending",
          scene: scenes[Math.floor(Math.random() * scenes.length)],
          hue: [348, 262, 190, 28, 96, 210][Math.floor(Math.random() * 6)]
        }, data));
        toast("আপলোড হয়েছে — পর্যালোচনার অপেক্ষায় আছে");
      }
      saveState(); closeModal(); renderHome(); renderStudio();
      if (!editing) goNav("studio");
    });
  });
}
function studioItem(v) {
  return `<div class="studio-item">
    <span class="thumb">${sceneArt(v, false)}${partBadge(v)}</span>
    <div>
      <strong>${esc(v.title)}</strong>
      <div class="card-meta">${esc(catsOf(v)[0])}${v.series ? " · " + esc(v.series) : ""} · ${esc(v.duration || "")}
        · ${v.status === "pending" ? "<span style='color:var(--gold);font-weight:700'>পর্যালোচনার অপেক্ষায়</span>" : "প্রকাশিত ✓"}</div>
      <div class="studio-actions">
        ${v.status === "pending" ? `<button class="small-btn approve" data-approve="${esc(v.id)}">অনুমোদন দিয়ে প্রকাশ করুন</button>` : ""}
        <button class="small-btn" data-watch="${esc(v.id)}">দেখুন</button>
        <button class="small-btn" data-edit="${esc(v.id)}">সম্পাদনা</button>
        <button class="small-btn danger" data-delete="${esc(v.id)}">মুছে ফেলুন</button>
      </div>
    </div>
  </div>`;
}
function renderStudio() {
  const box = $("#studioContent");
  if (!state.profile || !state.channel) {
    box.innerHTML = `<div class="panel">
      <h2>আগে অ্যাকাউন্ট তৈরি করুন</h2>
      <p class="card-meta" style="margin-bottom:1rem">নিজের চ্যানেল খুললেই ভিডিও আপলোড, সম্পাদনা আর প্রকাশ করা যাবে।</p>
      <button class="btn btn-primary" id="studioSignup">অ্যাকাউন্ট তৈরি করুন</button>
    </div>`;
    $("#studioSignup").addEventListener("click", () => openAuthForm(true));
    return;
  }
  const mine = state.userVideos;
  const pending = mine.filter(v => v.status === "pending");
  const published = mine.filter(v => v.status === "published");
  box.innerHTML = `
  <div class="studio-grid">
    <div class="panel">
      <h2>${esc(state.channel.name)}</h2>
      <p class="card-meta">${esc(state.channel.bio || "")}</p>
      <p class="card-meta" style="margin:.6rem 0 1rem">প্রকাশিত: ${toBn(published.length)}টি · পর্যালোচনার অপেক্ষায়: ${toBn(pending.length)}টি</p>
      <div style="display:flex;gap:.6rem;flex-wrap:wrap">
        <button class="btn btn-primary" id="studioUpload">＋ নতুন ভিডিও আপলোড</button>
        <button class="btn btn-ghost" id="studioChannel">আমার চ্যানেল দেখুন</button>
      </div>
      <h2 style="margin-top:1.8rem">যোগাযোগ / অভিযোগের বার্তা</h2>
      ${state.messages.length ? state.messages.map(m => `
        <div class="message-item">
          <strong>${esc(m.type)}</strong> · ${esc(m.name)}${m.contact ? " · " + esc(m.contact) : ""}
          <div class="card-meta">${esc(m.message)}</div>
        </div>`).join("") : `<p class="empty-note">এখনো কোনো বার্তা আসেনি। ফুটারের ফর্ম থেকে পাঠালে এখানে দেখা যাবে।</p>`}
    </div>
    <div class="panel">
      <h2>আমার ভিডিও</h2>
      ${mine.length ? mine.map(studioItem).join("") :
        `<p class="empty-note">এখনো কোনো ভিডিও আপলোড করেননি। “নতুন ভিডিও আপলোড” দিয়ে শুরু করুন।</p>`}
    </div>
  </div>`;
  $("#studioUpload").addEventListener("click", () => openUploadForm(null));
  $("#studioChannel").addEventListener("click", () => openChannel(state.channel.name));
  box.querySelectorAll("[data-approve]").forEach(btn => btn.addEventListener("click", () => {
    const v = state.userVideos.find(x => x.id === btn.dataset.approve);
    if (v) { v.status = "published"; v.age = "এইমাত্র"; saveState(); renderHome(); renderStudio(); toast("ভিডিও প্রকাশ হয়েছে!"); }
  }));
  box.querySelectorAll("[data-edit]").forEach(btn => btn.addEventListener("click", () => {
    const v = state.userVideos.find(x => x.id === btn.dataset.edit);
    if (v) openUploadForm(v);
  }));
  box.querySelectorAll("[data-delete]").forEach(btn => btn.addEventListener("click", () => {
    state.userVideos = state.userVideos.filter(x => x.id !== btn.dataset.delete);
    saveState(); renderHome(); renderStudio(); toast("ভিডিও মুছে ফেলা হয়েছে");
  }));
}

/* ---------- Theme ---------- */
function applyTheme() {
  document.documentElement.dataset.theme = state.theme === "light" ? "light" : "dark";
  $("#themeToggle").textContent = state.theme === "light" ? "☀" : "☾";
  $("#themeToggle").title = state.theme === "light" ? "ডার্ক মোডে যান" : "লাইট মোডে যান";
}

/* ---------- Global wiring ---------- */
function setCategory(cat) {
  activeCategory = cat;
  renderHome();
  showView("home");
}
document.addEventListener("click", (e) => {
  const watch = e.target.closest("[data-watch]");
  if (watch) { openWatch(watch.dataset.watch); return; }
  const series = e.target.closest("[data-series]");
  if (series) { openSeries(series.dataset.series); return; }
  const nav = e.target.closest("[data-nav]");
  if (nav) { goNav(nav.dataset.nav); return; }
  const chip = e.target.closest("[data-chip]");
  if (chip) { setCategory(chip.dataset.chip); return; }
  const chipLink = e.target.closest("[data-chip-link]");
  if (chipLink) { setCategory(chipLink.dataset.chipLink); return; }
  const catLink = e.target.closest("[data-category-link]");
  if (catLink) { setCategory(catLink.dataset.categoryLink); return; }
});

function bindSearch(input, other) {
  input.addEventListener("input", () => {
    searchQuery = input.value;
    other.value = input.value;
    renderHome();
    if (!$("#view-home").classList.contains("is-active")) showView("home");
  });
}

function init() {
  applyTheme();
  renderAuth();
  renderHome();
  setupHero();
  setupHeroVideo();
  setupAtmosphere();
  setupKeyboard();
  $("#year").textContent = toBn(new Date().getFullYear());

  $("#themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    saveState(); applyTheme();
    toast(state.theme === "light" ? "লাইট মোড চালু হয়েছে" : "ডার্ক মোড চালু হয়েছে");
  });
  $("#uploadBtn").addEventListener("click", () => openUploadForm(null));
  bindSearch($("#searchInput"), $("#searchInputMobile"));
  bindSearch($("#searchInputMobile"), $("#searchInput"));
  $("#clearFilter").addEventListener("click", () => {
    activeCategory = "সব"; searchQuery = "";
    $("#searchInput").value = ""; $("#searchInputMobile").value = "";
    renderHome();
  });

  $("#modalClose").addEventListener("click", closeModal);
  $("#modalBackdrop").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.messages.unshift({
      name: String(fd.get("name")).trim(),
      contact: String(fd.get("contact") || "").trim(),
      type: String(fd.get("type")),
      message: String(fd.get("message")).trim(),
      at: new Date().toISOString()
    });
    saveState();
    e.target.reset();
    $("#contactSuccess").hidden = false;
    toast("বার্তা পাঠানো হয়েছে");
  });

  $("#privacyBtn").addEventListener("click", () => openModal("গোপনীয়তা নীতি", `
    <p class="legal-text">এই ডেমো সংস্করণে আপনার অ্যাকাউন্ট, লাইক, সেভ, দেখার অগ্রগতি ও বার্তা শুধু আপনার নিজের ব্রাউজারেই (localStorage) থাকে। কোনো তথ্য সার্ভারে পাঠানো হয় না।

আসল লাইভ সংস্করণে অ্যাকাউন্ট ও ডেটাবেসের জন্য Supabase ব্যবহার করা হবে, তখন এই নীতি হালনাগাদ করা হবে।</p>`));
  $("#termsBtn").addEventListener("click", () => openModal("শর্তাবলি", `
    <p class="legal-text">DEAD ZONE-এ আপলোড করা ভিডিওর দায়িত্ব আপলোডকারীর নিজের। অন্যের কপিরাইট করা ভিডিও আপলোড করা যাবে না।

পর্যালোচনায় আপত্তিকর বা কপিরাইট লঙ্ঘনকারী ভিডিও প্রকাশ করা হবে না এবং মুছে ফেলা হতে পারে।</p>`));
}

document.addEventListener("DOMContentLoaded", init);
