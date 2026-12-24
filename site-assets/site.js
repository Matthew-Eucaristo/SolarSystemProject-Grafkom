const demo = document.querySelector("#demo-player");
const playButton = demo?.querySelector(".play-button");

playButton?.addEventListener("click", () => {
  const iframe = document.createElement("iframe");
  iframe.src =
    "https://www.youtube-nocookie.com/embed/TK7Y2XDgEno?autoplay=1&rel=0";
  iframe.title = "SpaceWar project demo — Humans are NOT weaklings";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  demo.replaceChildren(iframe);
});
