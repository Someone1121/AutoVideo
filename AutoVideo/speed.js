(() => {
  function configureVideo(video) {
    if (!(video instanceof HTMLVideoElement)) return;

    video.muted = true;
    if (video.playbackRate !== 16) {
      video.playbackRate = 16;
    }
  }

  for (const eventName of ["loadedmetadata", "play", "playing"]) {
    document.addEventListener(eventName, event => configureVideo(event.target), true);
  }

  document.querySelectorAll("video").forEach(configureVideo);
})();
