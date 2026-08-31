// Fetches a JSON file of entries and renders them into <ul id="list">.
// Used by work.html and writing.html — see data/work.json and data/writing.json.
async function renderList({ src, listId, emptyText, itemHref, itemMeta }) {
  const list = document.getElementById(listId);
  let entries = [];
  try {
    const res = await fetch(src);
    entries = await res.json();
  } catch (err) {
    console.error('Could not load', src, err);
  }

  if (!entries.length) {
    list.outerHTML = `<p class="empty-state">${emptyText}</p>`;
    return;
  }

  list.innerHTML = entries.map((entry) => `
    <li>
      <a class="entry" href="${itemHref(entry)}">
        <div class="entry-row">
          <span class="entry-title">${entry.title}</span>
          <span class="entry-meta">${itemMeta(entry)}</span>
        </div>
        <div class="entry-desc">${entry.description || ''}</div>
      </a>
    </li>
  `).join('');
}
