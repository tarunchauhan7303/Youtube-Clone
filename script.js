/* =========================================================
   MOCK DATA
========================================================= */
const CATEGORIES = ["All","Music","Gaming","News","Live","Cooking","JavaScript","React","Travel","Comedy","Podcasts","Fitness","Design","Nature","Sports"];

const CHANNELS = [
  {name:"CodeCrafters", subs:"1.2M", color:"#ff5757"},
  {name:"Nova Kitchen", subs:"842K", color:"#ff9f1c"},
  {name:"Trail & Peak", subs:"310K", color:"#2ec4b6"},
  {name:"Pixel Play", subs:"2.4M", color:"#7b2ff7"},
  {name:"Lo-fi Lounge", subs:"5.1M", color:"#e63946"},
  {name:"Byte Sized", subs:"98K", color:"#457b9d"},
  {name:"World Wire", subs:"1.8M", color:"#1d3557"},
  {name:"FitFlow", subs:"620K", color:"#06d6a0"},
  {name:"Studio Nine", subs:"455K", color:"#f72585"},
  {name:"Open Road", subs:"212K", color:"#ffb703"},
  {name:"Deep Dive Docs", subs:"3.3M", color:"#8338ec"},
  {name:"Comic Relief", subs:"760K", color:"#fb8500"},
];

const TITLES = [
  "Building a Full Stack App in 100 Minutes",
  "The Best Pasta You'll Ever Make at Home",
  "Sunrise Hike to the Hidden Ridge",
  "This Changes Everything for Web Devs",
  "3 Hours of Lo-fi Beats to Study To",
  "Why Your Code Reviews Are Broken",
  "Breaking: Global Markets React to New Policy",
  "Full Body Workout — No Equipment Needed",
  "Behind the Scenes: Making of Our Album",
  "Van Life: 30 Days on the Open Road",
  "The Documentary That Explains Everything",
  "Stand-Up Special: Live in the City",
  "React vs Vue in 2026 — Honest Comparison",
  "How I Learned to Cook Without a Recipe",
  "Exploring the Deepest Cave System on Earth",
  "Design Systems That Actually Scale",
  "A Day in the Life of a Game Developer",
  "Top 10 JavaScript Tricks You Didn't Know",
  "Street Food Tour: Night Market Edition",
  "Training Like a Pro Athlete for a Week",
  "The Quiet Town Nobody Talks About",
  "CSS Grid Explained in 12 Minutes",
  "We Tried the World's Spiciest Noodles",
  "Live Coding: Building a Game From Scratch",
  "How Cities Are Redesigning for Bikes",
  "Podcast Ep. 42 — The Future of Work",
  "This One Habit Changed My Mornings",
  "Mountain Biking the Alps: Full Route",
  "Understanding Async JavaScript Once and for All",
  "Minimalist Desk Setup Tour 2026",
];

const CATEGORY_MAP = ["JavaScript","Cooking","Nature","React","Music","JavaScript","News","Fitness","Music","Travel","Nature","Comedy","React","Cooking","Nature","Design","Gaming","JavaScript","Travel","Fitness","Travel","JavaScript","Cooking","Gaming","News","Podcasts","Fitness","Sports","JavaScript","Design"];

function randPast(){
  const opts = ["3 hours ago","7 hours ago","Yesterday","2 days ago","4 days ago","1 week ago","2 weeks ago","3 weeks ago","1 month ago","2 months ago","5 months ago","1 year ago"];
  return opts[Math.floor(Math.random()*opts.length)];
}
function randViews(){
  const n = Math.random()*4900 + 100;
  if(n > 1000) return (n/1000).toFixed(1)+"M views";
  return Math.floor(n)+"K views";
}
function randDuration(){
  const m = Math.floor(Math.random()*40)+1;
  const s = Math.floor(Math.random()*60);
  return `${m}:${s.toString().padStart(2,"0")}`;
}

const VIDEOS = TITLES.map((title, i) => {
  const channel = CHANNELS[i % CHANNELS.length];
  return {
    id: "v" + i,
    title,
    channel: channel.name,
    color: channel.color,
    subs: channel.subs,
    category: CATEGORY_MAP[i],
    views: randViews(),
    time: randPast(),
    duration: randDuration(),
    thumb: `https://picsum.photos/seed/ytclone${i}/500/281`,
    likes: Math.floor(Math.random()*40000 + 500),
    description: "In this video we break things down step by step so it's easy to follow along, whatever your starting point. Thanks for watching — drop a comment below and let us know what you'd like to see next!\n\n#content #video ",
  };
});

const COMMENT_AUTHORS = ["Alex Rivera","Jordan Lee","Sam Patel","Casey Kim","Morgan Diaz","Taylor Chen","Riley Brooks"];
const COMMENT_TEXTS = [
  "This was exactly what I needed, thank you!",
  "Great explanation, way clearer than other videos on this.",
  "Can you do a follow up on this topic?",
  "Underrated channel, deserves way more views.",
  "I tried this myself and it actually worked!",
  "Who's watching this in 2026?",
  "The editing on this video is so clean.",
  "Subscribed after watching this, keep it up!",
];
function makeComments(){
  const count = Math.floor(Math.random()*4)+3;
  const list = [];
  for(let i=0;i<count;i++){
    list.push({
      author: COMMENT_AUTHORS[Math.floor(Math.random()*COMMENT_AUTHORS.length)],
      text: COMMENT_TEXTS[Math.floor(Math.random()*COMMENT_TEXTS.length)],
      time: randPast(),
      likes: Math.floor(Math.random()*300),
    });
  }
  return list;
}

/* =========================================================
   STATE
========================================================= */
const state = {
  view: "home",
  activeCategory: "All",
  searchQuery: "",
  currentVideo: null,
  liked: new Set(),
  subscribed: new Set(),
};

/* =========================================================
   ELEMENTS
========================================================= */
const chipsEl = document.getElementById("chips");
const videoGridEl = document.getElementById("videoGrid");
const watchPageEl = document.getElementById("watchPage");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const subsListEl = document.querySelector(".subs-list");

/* =========================================================
   RENDER: CHIPS
========================================================= */
function renderChips(){
  chipsEl.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const chip = document.createElement("button");
    chip.className = "chip" + (cat === state.activeCategory ? " active" : "");
    chip.textContent = cat;
    chip.addEventListener("click", () => {
      state.activeCategory = cat;
      renderChips();
      renderGrid();
    });
    chipsEl.appendChild(chip);
  });
}

/* =========================================================
   RENDER: VIDEO GRID
========================================================= */
function initials(name){
  return name.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
}

function renderGrid(){
  let list = VIDEOS;
  if(state.activeCategory !== "All"){
    list = list.filter(v => v.category === state.activeCategory);
  }
  if(state.searchQuery){
    const q = state.searchQuery.toLowerCase();
    list = list.filter(v => v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q));
  }

  videoGridEl.innerHTML = "";
  if(list.length === 0){
    videoGridEl.innerHTML = `<p style="grid-column:1/-1;color:var(--text-secondary);padding:40px 0;text-align:center;">No results found.</p>`;
    return;
  }

  list.forEach(v => {
    const card = document.createElement("div");
    card.className = "video-card";
    card.innerHTML = `
      <div class="thumb-wrap">
        <img src="${v.thumb}" alt="${v.title}" loading="lazy">
        <span class="duration">${v.duration}</span>
      </div>
      <div class="video-info">
        <div class="card-avatar" style="background:${v.color}">${initials(v.channel)}</div>
        <div>
          <p class="video-title">${v.title}</p>
          <p class="video-sub">${v.channel}</p>
          <p class="video-sub">${v.views} • ${v.time}</p>
        </div>
      </div>
    `;
    card.addEventListener("click", () => openVideo(v));
    videoGridEl.appendChild(card);
  });
}

/* =========================================================
   RENDER: SIDEBAR SUBSCRIPTIONS
========================================================= */
function renderSubsList(){
  subsListEl.innerHTML = `<p class="sidebar-heading">Subscriptions</p>`;
  CHANNELS.slice(0,8).forEach(c => {
    const item = document.createElement("a");
    item.className = "sidebar-item";
    item.innerHTML = `<div class="sub-avatar" style="background:${c.color}">${initials(c.name)}</div><span>${c.name}</span>`;
    subsListEl.appendChild(item);
  });
}

/* =========================================================
   WATCH PAGE
========================================================= */
function openVideo(video){
  state.currentVideo = video;
  video.comments = video.comments || makeComments();
  state.view = "watch";

  document.getElementById("videoGrid").classList.add("hidden");
  document.getElementById("chips").classList.add("hidden");
  watchPageEl.classList.remove("hidden");
  window.scrollTo({top:0, behavior:"smooth"});

  document.getElementById("watchTitle").textContent = video.title;
  document.getElementById("watchAvatar").textContent = initials(video.channel);
  document.getElementById("watchAvatar").style.background = video.color;
  document.getElementById("watchChannel").textContent = video.channel;
  document.getElementById("watchSubs").textContent = video.subs + " subscribers";
  document.getElementById("likeCount").textContent = formatCount(video.likes + (state.liked.has(video.id)?1:0));
  document.getElementById("descMeta").textContent = `${video.views} • ${video.time}`;
  document.getElementById("descText").textContent = video.description;
  document.getElementById("commentsCount").textContent = `${video.comments.length} Comments`;

  const subBtn = document.getElementById("subscribeBtn");
  subBtn.textContent = state.subscribed.has(video.channel) ? "Subscribed" : "Subscribe";
  subBtn.classList.toggle("subscribed", state.subscribed.has(video.channel));

  const likeBtn = document.getElementById("likeBtn");
  likeBtn.classList.toggle("liked", state.liked.has(video.id));

  renderComments(video);
  renderRelated(video);
}

function formatCount(n){
  if(n >= 1000) return (n/1000).toFixed(1)+"K";
  return n.toString();
}

function renderComments(video){
  const el = document.getElementById("commentsList");
  el.innerHTML = "";
  video.comments.forEach(c => {
    const div = document.createElement("div");
    div.className = "comment";
    div.innerHTML = `
      <div class="channel-avatar small" style="background:#555">${initials(c.author)}</div>
      <div class="comment-body">
        <div class="comment-head">
          <span class="comment-author">${c.author}</span>
          <span class="comment-time">${c.time}</span>
        </div>
        <p class="comment-text">${c.text}</p>
        <div class="comment-actions">
          <svg viewBox="0 0 24 24"><path d="M7 22h11a2 2 0 002-2l1-8a2 2 0 00-2-2h-6l1-5a2 2 0 00-2-2L7 9v13z" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/></svg>
          <span>${c.likes}</span>
          <svg viewBox="0 0 24 24" style="transform:rotate(180deg)"><path d="M7 22h11a2 2 0 002-2l1-8a2 2 0 00-2-2h-6l1-5a2 2 0 00-2-2L7 9v13z" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/></svg>
          <span style="cursor:pointer">Reply</span>
        </div>
      </div>
    `;
    el.appendChild(div);
  });
}

function renderRelated(current){
  const sidebarEl = document.getElementById("watchSidebar");
  sidebarEl.innerHTML = "";
  const related = VIDEOS.filter(v => v.id !== current.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 14);

  related.forEach(v => {
    const card = document.createElement("div");
    card.className = "related-card";
    card.innerHTML = `
      <div class="related-thumb"><img src="${v.thumb}" alt="${v.title}" loading="lazy"></div>
      <div class="related-info">
        <p class="related-title">${v.title}</p>
        <p class="related-channel">${v.channel}</p>
        <p class="related-sub">${v.views} • ${v.time}</p>
      </div>
    `;
    card.addEventListener("click", () => openVideo(v));
    sidebarEl.appendChild(card);
  });
}

function closeWatch(){
  state.view = "home";
  state.currentVideo = null;
  watchPageEl.classList.add("hidden");
  document.getElementById("videoGrid").classList.remove("hidden");
  document.getElementById("chips").classList.remove("hidden");
  window.scrollTo({top:0});
}

/* =========================================================
   EVENTS: HEADER / SEARCH / THEME / SIDEBAR
========================================================= */
document.getElementById("logoBtn").addEventListener("click", (e) => {
  e.preventDefault();
  searchInput.value = "";
  state.searchQuery = "";
  state.activeCategory = "All";
  renderChips();
  closeWatch();
  renderGrid();
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.searchQuery = searchInput.value.trim();
  closeWatch();
  renderGrid();
});

const menuBtn = document.getElementById("menuBtn");
const sidebarOverlay = document.getElementById("sidebarOverlay");
function isMobile(){ return window.innerWidth <= 900; }
menuBtn.addEventListener("click", () => {
  if(isMobile()){
    document.body.classList.toggle("sidebar-open");
  } else {
    document.body.classList.toggle("sidebar-collapsed");
  }
});
sidebarOverlay.addEventListener("click", () => document.body.classList.remove("sidebar-open"));

const themeBtn = document.getElementById("themeBtn");
function setTheme(t){
  document.documentElement.setAttribute("data-theme", t);
  try{ localStorage.setItem("ytclone-theme", t); }catch(e){}
}
themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(current);
});
(function initTheme(){
  let saved = "light";
  try{ saved = localStorage.getItem("ytclone-theme") || "light"; }catch(e){}
  setTheme(saved);
})();

/* Sidebar nav items (Home / Shorts / Subscriptions / etc.) */
document.querySelectorAll(".sidebar-item[data-view]").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".sidebar-item[data-view]").forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    closeWatch();
    state.activeCategory = "All";
    state.searchQuery = "";
    searchInput.value = "";
    renderChips();
    renderGrid();
    document.body.classList.remove("sidebar-open");
  });
});

/* =========================================================
   EVENTS: WATCH PAGE ACTIONS
========================================================= */
document.getElementById("player").addEventListener("click", function(){
  const icon = this.querySelector(".play-icon");
  icon.classList.toggle("hidden");
});

document.getElementById("likeBtn").addEventListener("click", () => {
  const v = state.currentVideo;
  if(!v) return;
  const btn = document.getElementById("likeBtn");
  if(state.liked.has(v.id)){
    state.liked.delete(v.id);
  } else {
    state.liked.add(v.id);
  }
  btn.classList.toggle("liked", state.liked.has(v.id));
  document.getElementById("likeCount").textContent = formatCount(v.likes + (state.liked.has(v.id)?1:0));
});

document.getElementById("subscribeBtn").addEventListener("click", function(){
  const v = state.currentVideo;
  if(!v) return;
  if(state.subscribed.has(v.channel)){
    state.subscribed.delete(v.channel);
    this.textContent = "Subscribe";
    this.classList.remove("subscribed");
  } else {
    state.subscribed.add(v.channel);
    this.textContent = "Subscribed";
    this.classList.add("subscribed");
  }
});

document.getElementById("commentInput").addEventListener("keydown", (e) => {
  if(e.key === "Enter" && e.target.value.trim()){
    const v = state.currentVideo;
    v.comments.unshift({
      author: "You",
      text: e.target.value.trim(),
      time: "Just now",
      likes: 0,
    });
    e.target.value = "";
    document.getElementById("commentsCount").textContent = `${v.comments.length} Comments`;
    renderComments(v);
  }
});

/* =========================================================
   INIT
========================================================= */
renderChips();
renderSubsList();
renderGrid();