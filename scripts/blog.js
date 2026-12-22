/* Fetch public articles from DEV Community (Forem API). */
(() => {
  const username = "thecreativecoder";
  const featuredUrl = "https://dev.to/thecreativecoder/how-to-install-kali-linux-alongside-windows-1011-dual-boot-a-complete-beginners-guide-2i8b";
  const grid = document.getElementById("dev-articles");
  if (!grid) return;

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  async function loadArticles() {
    try {
      const response = await fetch(`https://dev.to/api/articles?username=${encodeURIComponent(username)}&per_page=30`);
      if (!response.ok) throw new Error(`DEV API responded with ${response.status}`);
      const articles = await response.json();
      const others = articles.filter(article => article.url !== featuredUrl);

      if (!others.length) {
        grid.innerHTML = '<p class="blog-loading">No additional articles found yet. Visit the DEV profile to see all publications.</p>';
        return;
      }

      grid.innerHTML = others.map(article => {
        const url = /^https:\/\/dev\.to\//.test(article.url || "") ? article.url : `https://dev.to/${username}`;
        const date = article.published_at
          ? new Date(article.published_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })
          : "DEV Community";
        const tags = (article.tag_list || []).slice(0, 2)
          .map(tag => `<span>${escapeHTML(tag)}</span>`).join("");
        const minutes = Number(article.reading_time_minutes) || 0;
        return `<a class="blog-card" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">
          <span class="blog-source">DEV COMMUNITY</span>
          <h4>${escapeHTML(article.title || "Untitled article")}</h4>
          <p>${escapeHTML(article.description || "Read the full article on DEV Community.")}</p>
          <div class="blog-meta">${tags}<span>${escapeHTML(date)}</span>${minutes ? `<span>${minutes} MIN READ</span>` : ""}</div>
        </a>`;
      }).join("");
    } catch (error) {
      console.warn("DEV Community articles could not be loaded:", error);
      grid.innerHTML = `<p class="blog-loading">Articles are temporarily unavailable. <a href="https://dev.to/${username}" target="_blank" rel="noopener noreferrer">Browse my DEV profile ↗</a></p>`;
    }
  }
  loadArticles();
})();
