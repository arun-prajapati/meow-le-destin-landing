/* Moved out of an inline <script> so the page works under a CSP without 'unsafe-inline' (28 Dec 2026). */
      (function () {
        const URL = "https://lemeowapis.meowadvancedintelligence.com/api/admin/pages/slug/terms-and-conditions";
        const loadingEl = document.getElementById("legalLoading");
        const errorEl = document.getElementById("legalError");
        const emptyEl = document.getElementById("legalEmpty");
        const contentEl = document.getElementById("legalContent");
        const titleEl = document.getElementById("legalTitle");
        const metaEl = document.getElementById("legalMeta");
        const retryBtn = document.getElementById("retryBtn");

        async function fetchTerms() {
          loadingEl.style.display = "flex";
          errorEl.style.display = "none";
          emptyEl.style.display = "none";
          contentEl.style.display = "none";

          try {
            const res = await fetch(URL, {
              headers: { Accept: "application/json", "X-Platform": "web" }
            });
            if (!res.ok) throw new Error("HTTP " + res.status);
            const json = await res.json();
            const page = json?.data;
            if (!page || !page.description || !page.description.trim()) {
              loadingEl.style.display = "none";
              emptyEl.style.display = "block";
              return;
            }
            if (page.title) {
              titleEl.textContent = page.title;
              document.title = page.title + " | Le Destin";
            }
            if (page.updated_at) {
              const d = new Date(page.updated_at);
              if (!isNaN(d.getTime())) {
                metaEl.textContent = "Last updated: " + d.toLocaleDateString("en-US", {
                  year: "numeric", month: "long", day: "numeric"
                });
                metaEl.style.display = "block";
              }
            }
            contentEl.innerHTML = page.description.trim();
            loadingEl.style.display = "none";
            contentEl.style.display = "block";
          } catch (err) {
            console.error("Failed to load terms:", err);
            loadingEl.style.display = "none";
            errorEl.style.display = "block";
          }
        }

        if (retryBtn) retryBtn.addEventListener("click", fetchTerms);
        fetchTerms();
      })();
    
