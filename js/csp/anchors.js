/* Moved out of an inline <script> so the page works under a CSP without 'unsafe-inline' (28 Dec 2026). */
      document.querySelectorAll('a[href^="#"]').forEach((a) =>
        a.addEventListener("click", (e) => {
          const t = document.querySelector(a.getAttribute("href"));
          if (t) {
            e.preventDefault();
            t.scrollIntoView({ behavior: "smooth" });
          }
        }),
      );

      const playHeroVideo = () => {
        const video = document.getElementById("heroBgVideo");
        if (!video) return;

        video.muted = true;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              document.removeEventListener("touchstart", playHeroVideo);
            })
            .catch(() => {});
        }
      };

      document.addEventListener("touchstart", playHeroVideo, { passive: true });
      window.addEventListener("load", () => {
        window.setTimeout(playHeroVideo, 200);
      });

      // Walkthrough JS (commented out — page loads home directly)
      // (() => {
      //   ... walkthrough logic ...
      // })();
    
