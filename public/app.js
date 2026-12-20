const fmt = (n) => (n === null || n === undefined ? "—" : Number(n).toLocaleString("en-IN"));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

async function main() {
  const data = await (await fetch("data.json")).json();
  document.getElementById("updated").textContent =
    `Last update: ${data.updatedAt} • Stats check: ${data.statsFetchedAt}`;
  document.getElementById("statsNote").textContent = data.statsNote || "";

  const totalVideos = data.channels.reduce((a, c) => a + c.videos.length, 0);
  const totalUploads = data.channels.reduce(
    (a, c) => a + c.videos.reduce((x, v) => x + Object.keys(v.links).length, 0), 0);
  const knownViews = data.channels.flatMap((c) => c.videos.map((v) => v.views)).filter((v) => v != null);
  const totalViews = knownViews.length ? knownViews.reduce((a, b) => a + b, 0) : null;
  const totalCredits = (data.flowCredits || []).reduce((a, c) => a + (c.remaining || 0), 0);

  document.getElementById("summary").innerHTML = [
    [totalVideos, "Total Videos"],
    [totalUploads, "Total Uploads (sab platforms)"],
    [fmt(totalViews), "Total Views (known)"],
    [fmt(totalCredits), "Flow Credits bache"],
  ].map(([n, l]) => `<div class="stat"><div class="num">${n}</div><div class="lbl">${l}</div></div>`).join("");

  document.getElementById("credits").innerHTML = (data.flowCredits || []).map((c) =>
    `<div class="credit"><span>${esc(c.account)}</span><span><b>${fmt(c.remaining)}</b> credits <span class="muted">• reset ${esc(c.reset)}</span></span></div>`
  ).join("");

  document.getElementById("channels").innerHTML = data.channels.map((ch) => `
    <section class="channel" style="--accent:${esc(ch.accent)}">
      <div class="ch-head">
        <img src="${esc(ch.logo)}" alt="${esc(ch.name)} logo">
        <div>
          <h2>${esc(ch.name)}</h2>
          <p class="tagline">${esc(ch.tagline)}</p>
        </div>
        <div class="ch-count"><div class="num">${ch.videos.length}</div><div class="lbl">videos published</div></div>
      </div>

      <div class="platforms">
        ${ch.platforms.map((p) => `
          <a class="platform" href="${esc(p.url)}" target="_blank" rel="noopener">
            ${esc(p.name)} • ${esc(p.handle)}
            <span class="followers">${p.name === "YouTube" ? "Subscribers" : "Followers"}: ${fmt(p.followers)}</span>
          </a>`).join("")}
      </div>

      <div class="schedule"><b>🗓 Schedule:</b> ${esc(ch.schedule)}<br>
        <span class="muted">Agli uploads: ${ch.nextUploads.map(esc).join(" • ")}</span>
      </div>

      <table>
        <thead><tr><th>Video</th><th>Date</th><th>Type</th><th>Views</th><th>Links</th></tr></thead>
        <tbody>
          ${ch.videos.map((v) => `<tr>
            <td>${esc(v.title)}</td>
            <td>${esc(v.date)}</td>
            <td><span class="badge">${esc(v.type)}</span></td>
            <td>${fmt(v.views)}</td>
            <td>${Object.entries(v.links).map(([k, u]) =>
              `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(k)} ↗</a>`).join("")}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </section>`).join("");
}

main().catch((e) => {
  document.getElementById("channels").innerHTML =
    `<section class="card">Data load nahi hua: ${esc(e.message)}</section>`;
});
