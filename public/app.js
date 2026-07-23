const paperList = document.getElementById('paper-list');
const paperCount = document.getElementById('paper-count');

async function loadPapers() {
  try {
    const response = await fetch('/api/papers');
    const papers = await response.json();

    paperCount.textContent = `${papers.length} papers available`;
    paperList.innerHTML = papers
      .map(
        (paper) => `
          <article class="card">
            <h3>${paper.title}</h3>
            <p class="meta">${paper.authors}</p>
            <p class="meta">${paper.year} • ${paper.category}</p>
            <span class="badge">Open abstract</span>
          </article>
        `
      )
      .join('');
  } catch (error) {
    paperCount.textContent = 'Unable to load papers';
    paperList.innerHTML = '<p>Could not fetch the paper list.</p>';
  }
}

loadPapers();
