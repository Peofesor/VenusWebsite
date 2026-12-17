// Plays muted demo videos only while they are on screen.
// Videos are marked with data-lazy-video and preload="none", so nothing is
// downloaded until a video scrolls into view; it pauses again when it leaves.
(function () {
    var videos = document.querySelectorAll('video[data-lazy-video]');

    if (!('IntersectionObserver' in window)) {
        videos.forEach(function (v) { v.play().catch(function () {}); });
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            var video = entry.target;
            if (entry.isIntersecting) {
                video.play().catch(function () {});
            } else {
                video.pause();
            }
        });
    }, { rootMargin: '200px 0px', threshold: 0.01 });

    videos.forEach(function (v) { observer.observe(v); });
})();
