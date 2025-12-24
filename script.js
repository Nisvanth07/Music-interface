const songs = [
  { title:"Vaathi Coming", artist:"Anirudh", src:"songs/vaathi.mp3", tag:"anirudh" },
  { title:"Arabic Kuthu", artist:"Anirudh", src:"songs/arabic_kuthu.mp3", tag:"anirudh" },
  { title:"Munbe Vaa", artist:"ARR", src:"songs/munbe_vaa.mp3", tag:"spb" },
  { title:"Po Nee Po", artist:"Anirudh", src:"songs/po_nee_po.mp3", tag:"anirudh" },
  { title:"Rowdy Baby", artist:"Dhanush, Dhee", src:"songs/rowdy_baby.mp3", tag:"anirudh" },
  { title:"Marana Mass", artist:"Anirudh", src:"songs/marana_mass.mp3", tag:"anirudh" },
  { title:"Enjoy Enjaami", artist:"Dhee", src:"songs/enjoy_enjaami.mp3", tag:"anirudh" },
  { title:"Kannana Kanne", artist:"Anirudh", src:"songs/kannana_kanne.mp3", tag:"anirudh" },
  { title:"Chellamma", artist:"Anirudh", src:"songs/chellamma.mp3", tag:"anirudh" },
  { title:"Kutty Story", artist:"Thalapathy Vijay", src:"songs/kutty_story.mp3", tag:"anirudh" },
  { title:"Vathi Raid", artist:"Anirudh", src:"songs/vathi_raid.mp3", tag:"anirudh" },
  { title:"Naan Pizhaippeno", artist:"SPB", src:"songs/naan_pizhaippeno.mp3", tag:"spb" },
  { title:"Suttrum Vizhi", artist:"SPB", src:"songs/suttrum_vizhi.mp3", tag:"spb" },
  { title:"Anbil Avan", artist:"SPB", src:"songs/anbil_avan.mp3", tag:"spb" },
  { title:"Pudhu Metro Rail", artist:"GV Prakash", src:"songs/pudhu_metro_rail.mp3", tag:"gvp" },
  { title:"Kutti Story", artist:"Anirudh", src:"songs/kutti_story.mp3", tag:"anirudh" },
  { title:"Arabic Kuthu 2", artist:"Anirudh", src:"songs/arabic_kuthu2.mp3", tag:"anirudh" },
  { title:"Vaathi Kabaddi", artist:"Anirudh", src:"songs/vaathi_kabaddi.mp3", tag:"anirudh" },
  { title:"Soorarai Pottru", artist:"GV Prakash", src:"songs/soorarai_pottru.mp3", tag:"gvp" },
  { title:"Pakka Local", artist:"Anirudh", src:"songs/pakka_local.mp3", tag:"anirudh" }
];

let index = 0;
let likedSongs = [];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("play");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const volIcon = document.getElementById("volIcon");
const playlistUI = document.getElementById("playlist");
const search = document.getElementById("search");
const menu = document.getElementById("menu");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const likeBtn = document.getElementById("likeBtn");

/* LOAD SONG */
function loadSong(i){
  index = i;
  audio.src = songs[i].src;
  title.innerText = songs[i].title;
  artist.innerText = songs[i].artist;
  cover.src = songs[i].img || "images/cover1.jpg";
  audio.currentTime = 0;
  audio.play();
  playBtn.innerHTML = '<i class="fas fa-pause"></i>';
  updateLikeBtn();
  renderPlaylist(songs);
}
loadSong(index);

/* PLAY / PAUSE */
playBtn.onclick = () => {
  if(audio.paused){
    audio.play();
    playBtn.innerHTML = '<i class="fas fa-pause"></i>'; // show pause icon when playing
  } else {
    audio.pause();
    playBtn.innerHTML = '<i class="fas fa-play"></i>'; // show play icon when paused
  }
};


/* NEXT / PREV */
function nextSong(){ loadSong((index+1)%songs.length); }
function prevSong(){ loadSong((index-1+songs.length)%songs.length); }

/* LIKE BUTTON */
likeBtn.onclick = () => {
  const song = songs[index];
  if(likedSongs.includes(song.title)){
    likedSongs = likedSongs.filter(s => s !== song.title);
  } else { likedSongs.push(song.title); }
  updateLikeBtn();
};
function updateLikeBtn(){
  likeBtn.className = likedSongs.includes(songs[index].title) ? "liked" : "";
}

/* PROGRESS */
audio.ontimeupdate = () => {
  progress.value = audio.duration ? (audio.currentTime/audio.duration)*100 : 0;
  currentTimeEl.innerText = formatTime(audio.currentTime);
  durationEl.innerText = formatTime(audio.duration);
};
progress.oninput = () => { audio.currentTime = (progress.value*audio.duration)/100; };
function formatTime(t){ if(isNaN(t)) return "0:00"; const min=Math.floor(t/60); const sec=Math.floor(t%60).toString().padStart(2,"0"); return `${min}:${sec}`; }

/* VOLUME */
audio.volume = 0.8;
volume.oninput = () => {
  audio.volume = volume.value/100;
  if(volume.value==0) volIcon.className="fas fa-volume-mute";
  else if(volume.value<50) volIcon.className="fas fa-volume-down";
  else volIcon.className="fas fa-volume-up";
};

/* PLAYLIST */
function renderPlaylist(list){
  playlistUI.innerHTML = "";
  list.forEach((s,i)=>{
    const activeClass = i===index ? "active" : "";
    playlistUI.innerHTML += `<li class="${activeClass}" onclick="loadSong(${i})">${s.title} - ${s.artist}</li>`;
  });
}

/* SEARCH */
search.oninput = () => {
  const val = search.value.toLowerCase();
  renderPlaylist(songs.filter(s=>s.title.toLowerCase().includes(val) || s.artist.toLowerCase().includes(val)));
};

/* FILTER */
function filterPlaylist(tag){
  if(tag === "all"){
    renderPlaylist(songs);
  } else if(tag === "liked"){
    // filter songs that are in likedSongs
    const likedList = songs.filter(s => likedSongs.includes(s.title));
    renderPlaylist(likedList);
  } else {
    renderPlaylist(songs.filter(s => s.tag === tag));
  }
}

/* PROFILE MENU */
function toggleMenu(){ menu.style.display = menu.style.display==="block"?"none":"block"; }
window.onclick = (e)=>{ if(!menu.contains(e.target) && !document.querySelector(".profile img").contains(e.target)) menu.style.display="none"; };

/* AUTO NEXT */
audio.onended = nextSong;

/* INITIAL RENDER */
renderPlaylist(songs);
