const film = document.querySelector("#film"), left = document.querySelector("#left");
film.querySelector("a").addEventListener("click", e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const v = document.createElement("iframe");
  v.src = "https://www.youtube-nocookie.com/embed/Yolc1E3FXsQ?autoplay=1&rel=0";
  v.title = "ColorRacer trailer"; v.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture"; v.allowFullscreen = true; v.referrerPolicy = "strict-origin-when-cross-origin";
  film.classList.add("on"); film.replaceChildren(v);
});
const now = new Date(), days = Math.round((Date.UTC(2027, 0, 20) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
if (days > 0) { left.textContent = days === 1 ? "One more day" : `${days} days to go`; left.hidden = false; }
