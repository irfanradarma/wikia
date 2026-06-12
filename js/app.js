// app.js

const CATEGORY_META = {
  'proses-pengawasan': {
    icon: '🔍',
    color: 'cat-proses',
    desc: 'Tahapan dan mekanisme pelaksanaan pengawasan Itjen Kemenkeu',
  },
  'instrumen': {
    icon: '🛠️',
    color: 'cat-instrumen',
    desc: 'Instrumen, sistem, dan alat bantu yang digunakan dalam pengawasan',
  },
  'pelaporan': {
    icon: '📋',
    color: 'cat-pelaporan',
    desc: 'Pelaporan hasil pengawasan dan tindak lanjut temuan',
  },
  'glosarium': {
    icon: '📖',
    color: 'cat-glosarium',
    desc: 'Kamus istilah dan definisi dalam Manual Pengawasan Itjen',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  injectToastContainer();
  mergeLocalStorageData();
  populateSidebars();
  setupSearch();
  checkAuth();
  window.addEventListener('hashchange', handleRoute);
  handleRoute();

  // Smooth scroll and highlight for Table of Contents (TOC) links
  document.addEventListener('click', (e) => {
    const tocLink = e.target.closest('.toc-box a');
    if (tocLink) {
      e.preventDefault();
      const href = tocLink.getAttribute('href');
      const targetId = href.substring(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
        targetEl.style.animation = 'none';
        void targetEl.offsetHeight; // trigger reflow
        targetEl.style.animation = 'highlight 1.8s ease-out';
      }
    }
  });
});

// ===== DATA HELPERS =====

function mergeLocalStorageData() {
  const savedData = localStorage.getItem('WIKI_DATA_EDITS');
  if (!savedData) return;
  const edits = JSON.parse(savedData);
  for (const edit of edits) {
    const idx = WIKI_DATA.articles.findIndex(a => a.id === edit.id);
    if (idx > -1) {
      if (edit.content !== undefined) WIKI_DATA.articles[idx].content = edit.content;
      if (edit.tags !== undefined) WIKI_DATA.articles[idx].tags = edit.tags;
      if (edit.related !== undefined) WIKI_DATA.articles[idx].related = edit.related;
      if (edit.title !== undefined) WIKI_DATA.articles[idx].title = edit.title;
      if (edit.category !== undefined) WIKI_DATA.articles[idx].category = edit.category;
      if (edit.summary !== undefined) WIKI_DATA.articles[idx].summary = edit.summary;
    } else {
      WIKI_DATA.articles.push(edit);
    }
  }
}

function getArticlesByCategory(categoryId) {
  return WIKI_DATA.articles.filter(a => a.category === categoryId);
}
function getArticleById(id) {
  return WIKI_DATA.articles.find(a => a.id === id);
}
function getCategoryById(id) {
  return WIKI_DATA.categories.find(c => c.id === id);
}
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ===== SIDEBAR =====

function populateSidebars() {
  const catMap = {
    'proses-pengawasan': 'sidebar-proses',
    'instrumen': 'sidebar-instrumen',
    'pelaporan': 'sidebar-pelaporan',
    'glosarium': 'sidebar-glosarium',
  };
  for (const cat of WIKI_DATA.categories) {
    const ul = document.getElementById(catMap[cat.id]);
    if (!ul) continue;
    ul.innerHTML = getArticlesByCategory(cat.id)
      .map(a => `<li><a href="#article/${a.id}">${escapeHtml(a.title)}</a></li>`)
      .join('');
  }
}

// ===== ROUTING =====

window.navigateTo = function(path) {
  if (path === 'home') path = '';
  if (path.endsWith('-cat')) path = 'cat/' + path.replace('-cat', '');
  window.location.hash = path;
};

function handleRoute() {
  const hash = window.location.hash.replace('#', '') || 'home';
  const container = document.getElementById('content-inner');
  container.innerHTML = '';

  if (hash === 'home') renderHome(container);
  else if (hash === 'all-articles') renderAllArticles(container);
  else if (hash === 'new-article') renderNewArticle(container);
  else if (hash.startsWith('article/')) renderArticle(container, hash.split('/')[1]);
  else if (hash.startsWith('edit/')) renderEditArticle(container, hash.split('/')[1]);
  else if (hash.startsWith('cat/')) renderCategory(container, hash.split('/')[1]);
  else if (hash.startsWith('search/')) renderSearchResults(container, decodeURIComponent(hash.split('/')[1]));
  else renderHome(container);

  highlightActiveSidebarLink(hash);
}

function highlightActiveSidebarLink(hash) {
  document.querySelectorAll('.sidebar-nav-list a').forEach(a => {
    const href = a.getAttribute('href').replace('#', '');
    a.classList.toggle('active', href === hash);
  });
}

// ===== RENDER: HOME =====

function renderHome(container) {
  const totalArticles = WIKI_DATA.articles.length;
  const totalCats = WIKI_DATA.categories.length;
  const recent = WIKI_DATA.articles.slice(-6).reverse();

  let heroHtml = `
    <div class="home-hero">
      <h1>Wikia Manual Pengawasan</h1>
      <p>Ensiklopedia internal pelaksanaan pengawasan Inspektorat Jenderal Kementerian Keuangan — referensi prosedur, instrumen, pelaporan, dan glosarium.</p>
      <div class="hero-stats">
        <div class="hero-stat"><span class="stat-num">${totalArticles}</span><span class="stat-label">Artikel</span></div>
        <div class="hero-stat"><span class="stat-num">${totalCats}</span><span class="stat-label">Kategori</span></div>
        <div class="hero-stat"><span class="stat-num">1</span><span class="stat-label">Edisi</span></div>
      </div>
    </div>
  `;

  let catsHtml = `<div class="home-section-title"><span class="sec-icon">📂</span> Kategori</div>
  <div class="home-categories">`;
  WIKI_DATA.categories.forEach(cat => {
    const meta = CATEGORY_META[cat.id] || { icon: '📄', color: 'cat-proses', desc: '' };
    const count = getArticlesByCategory(cat.id).length;
    catsHtml += `
      <a class="cat-card" href="#cat/${cat.id}">
        <div class="cat-card-header ${meta.color}">
          <span class="cat-card-icon">${meta.icon}</span>
          <span class="cat-card-title">${escapeHtml(cat.label)}</span>
        </div>
        <div class="cat-card-body">
          <div class="cat-card-desc">${escapeHtml(meta.desc)}</div>
        </div>
        <div class="cat-card-footer">
          <span class="cat-card-count">${count} artikel</span>
          <span class="cat-card-link">Lihat semua →</span>
        </div>
      </a>
    `;
  });
  catsHtml += `</div>`;

  let recentHtml = `<div class="home-section-title"><span class="sec-icon">🕐</span> Artikel Terbaru</div>
  <div class="article-list-grid">`;
  recent.forEach(a => {
    const catMeta = CATEGORY_META[a.category] || { icon: '📄' };
    recentHtml += `
      <a class="article-list-item" href="#article/${a.id}">
        <div class="ali-title">${escapeHtml(a.title)}</div>
        <div class="ali-cat">${catMeta.icon} ${escapeHtml(getCategoryById(a.category)?.label || '')}</div>
        <div class="ali-excerpt">${escapeHtml(a.summary)}</div>
      </a>
    `;
  });
  recentHtml += `</div>`;

  container.innerHTML = heroHtml + catsHtml + recentHtml;
}

// ===== RENDER: ARTICLE =====

function addHeadingIds(htmlString) {
  return htmlString.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (match, tag, attrs, text) => {
    const plainText = text.replace(/<[^>]+>/g, '').trim();
    const id = plainText.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '').slice(0, 60);
    if (attrs.includes('id=')) return match;
    return `<${tag}${attrs} id="${id}">${text}</${tag}>`;
  });
}

function buildTOC(htmlString) {
  const matches = [...htmlString.matchAll(/<h([23])[^>]*id="([^"]*)"[^>]*>([\s\S]*?)<\/h[23]>/gi)];
  if (matches.length < 3) return '';

  let tocHtml = `<div class="toc-box"><div class="toc-title">Daftar Isi</div><ol>`;
  let inH3 = false;
  matches.forEach(m => {
    const level = m[1];
    const id = m[2];
    const text = m[3].replace(/<[^>]+>/g, '').trim();
    if (level === '2') {
      if (inH3) { tocHtml += '</ol></li>'; inH3 = false; }
      tocHtml += `<li><a href="#${id}">${escapeHtml(text)}</a>`;
    } else {
      if (!inH3) { tocHtml += '<ol>'; inH3 = true; }
      tocHtml += `<li><a href="#${id}">${escapeHtml(text)}</a></li>`;
    }
  });
  if (inH3) tocHtml += '</ol></li>';
  tocHtml += `</ol></div>`;
  return tocHtml;
}

function renderArticle(container, id) {
  const article = getArticleById(id);
  if (!article) { container.innerHTML = '<h1>Artikel tidak ditemukan</h1>'; return; }

  const category = getCategoryById(article.category);
  const catMeta = CATEGORY_META[article.category] || { icon: '📄', color: 'cat-proses' };
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';

  const tagsHtml = article.tags.map(t =>
    `<span class="meta-tag">${escapeHtml(t)}</span>`
  ).join('');

  const editBtnHtml = isLoggedIn
    ? `<button class="article-edit-btn" onclick="navigateTo('edit/${article.id}')">✎ Edit</button>`
    : '';

  const processedContent = addHeadingIds(article.content);
  const toc = buildTOC(processedContent);

  let relatedHtml = '';
  if (article.related && article.related.length > 0) {
    const cards = article.related.map(rId => {
      const r = getArticleById(rId);
      return r ? `<a class="related-card" href="#article/${r.id}">${escapeHtml(r.title)}</a>` : '';
    }).join('');
    relatedHtml = `
      <div class="related-articles">
        <h3>Artikel Terkait</h3>
        <div class="related-grid">${cards}</div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="article-breadcrumb">
      <a href="#home">Wikia</a>
      <span class="bc-sep">›</span>
      <a href="#cat/${category.id}">${escapeHtml(category.label)}</a>
      <span class="bc-sep">›</span>
      <span>${escapeHtml(article.title)}</span>
    </div>

    <div class="article-header">
      <div class="article-header-left">
        <h1 class="article-title">${escapeHtml(article.title)}</h1>
        <div class="article-meta">
          <span class="meta-tag cat">${catMeta.icon} ${escapeHtml(category.label)}</span>
          <span class="meta-sep">·</span>
          ${tagsHtml}
        </div>
      </div>
      ${editBtnHtml}
    </div>

    <div class="article-body-wrap">
      ${toc}
      <div class="article-body">${processedContent}</div>
      ${relatedHtml}
    </div>
  `;
}

// ===== RENDER: CATEGORY =====

function renderCategory(container, catId) {
  const category = getCategoryById(catId);
  if (!category) { container.innerHTML = '<h1>Kategori tidak ditemukan</h1>'; return; }

  const meta = CATEGORY_META[catId] || { icon: '📄', color: 'cat-proses', desc: '' };
  const articles = getArticlesByCategory(catId);

  const rowsHtml = articles.map(a => `
    <div class="cat-article-row" onclick="window.location.hash='article/${a.id}'">
      <div class="car-title"><a href="#article/${a.id}">${escapeHtml(a.title)}</a></div>
      <div class="car-summary">${escapeHtml(a.summary)}</div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="cat-page-header">
      <div class="cat-page-banner ${meta.color}">
        <div class="cat-page-banner-icon">${meta.icon}</div>
        <div class="cat-page-banner-text">
          <h1>${escapeHtml(category.label)}</h1>
          <p>${escapeHtml(meta.desc)}</p>
        </div>
      </div>
      <div class="cat-page-stats">${articles.length} artikel dalam kategori ini</div>
    </div>

    <div class="cat-section">
      <div class="cat-section-body">${rowsHtml}</div>
    </div>
  `;
}

// ===== RENDER: ALL ARTICLES =====

function renderAllArticles(container) {
  let html = `
    <div class="all-articles-header">
      <h1>Semua Artikel</h1>
      <p>${WIKI_DATA.articles.length} artikel tersedia dalam ${WIKI_DATA.categories.length} kategori</p>
    </div>
  `;

  WIKI_DATA.categories.forEach(cat => {
    const meta = CATEGORY_META[cat.id] || { icon: '📄', color: 'cat-proses' };
    const articles = getArticlesByCategory(cat.id).sort((a, b) => a.title.localeCompare(b.title));
    const rowsHtml = articles.map(a => `
      <div class="cat-article-row" onclick="window.location.hash='article/${a.id}'">
        <div class="car-title"><a href="#article/${a.id}">${escapeHtml(a.title)}</a></div>
        <div class="car-summary">${escapeHtml(a.summary)}</div>
      </div>
    `).join('');

    html += `
      <div class="cat-section">
        <div class="cat-section-header ${meta.color}">${meta.icon} ${escapeHtml(cat.label)}</div>
        <div class="cat-section-body">${rowsHtml}</div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// ===== SEARCH =====

function searchArticles(query) {
  const q = query.toLowerCase();
  return WIKI_DATA.articles.filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.summary.toLowerCase().includes(q) ||
    a.tags.some(t => t.toLowerCase().includes(q))
  );
}

window.performSearch = function() {
  const input = document.getElementById('search-input');
  const query = input.value.trim();
  if (!query) return;
  document.getElementById('search-dropdown').classList.add('hidden');
  window.location.hash = 'search/' + encodeURIComponent(query);
};

function setupSearch() {
  const input = document.getElementById('search-input');
  const dropdown = document.getElementById('search-dropdown');

  input.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') { performSearch(); return; }
    const query = input.value.trim().toLowerCase();
    if (query.length < 2) { dropdown.classList.add('hidden'); return; }

    const results = searchArticles(query).slice(0, 6);
    if (results.length > 0) {
      dropdown.innerHTML = results.map(a => {
        const meta = CATEGORY_META[a.category] || { icon: '📄' };
        return `
          <div class="search-result-item" onclick="window.location.hash='article/${a.id}'; document.getElementById('search-dropdown').classList.add('hidden'); document.getElementById('search-input').value='';">
            <div class="sri-title">${escapeHtml(a.title)}</div>
            <div class="sri-category">${meta.icon} ${escapeHtml(getCategoryById(a.category)?.label || '')}</div>
            <div class="sri-excerpt">${escapeHtml(a.summary)}</div>
          </div>
        `;
      }).join('');
    } else {
      dropdown.innerHTML = `<div class="search-no-result">Tidak ada hasil untuk "<strong>${escapeHtml(query)}</strong>"</div>`;
    }
    dropdown.classList.remove('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#header-search')) dropdown.classList.add('hidden');
  });
}

function highlightQuery(text, query) {
  if (!query) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const re = new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
  return escaped.replace(re, '<mark class="srf-highlight">$1</mark>');
}

function renderSearchResults(container, query) {
  const results = searchArticles(query);

  let html = `
    <div class="search-results-header">
      <h1>Hasil Pencarian: "<em>${escapeHtml(query)}</em>"</h1>
      <p>Ditemukan <strong>${results.length}</strong> hasil.</p>
    </div>
  `;

  if (results.length > 0) {
    html += results.map(a => {
      const cat = getCategoryById(a.category);
      const meta = CATEGORY_META[a.category] || { icon: '📄' };
      return `
        <div class="search-result-full" onclick="window.location.hash='article/${a.id}'">
          <div class="srf-title">${highlightQuery(a.title, query)}</div>
          <div class="srf-cat">${meta.icon} ${escapeHtml(cat?.label || '')}</div>
          <div class="srf-excerpt">${highlightQuery(a.summary, query)}</div>
        </div>
      `;
    }).join('');
  } else {
    html += `<p style="color:var(--gray-60); margin-top:16px;">Tidak ditemukan artikel yang cocok.</p>`;
  }

  container.innerHTML = html;
}

// ===== AUTH =====

window.showLoginModal = function() {
  document.getElementById('login-modal').classList.remove('hidden');
  document.getElementById('login-error').classList.add('hidden');
  setTimeout(() => document.getElementById('username').focus(), 50);
};

window.hideLoginModal = function() {
  document.getElementById('login-modal').classList.add('hidden');
};

window.performLogin = function() {
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value;

  if (user === 'admin' && pass === 'admin') {
    sessionStorage.setItem('isLoggedIn', 'true');
    sessionStorage.setItem('username', user);
    hideLoginModal();
    checkAuth();
    handleRoute();
  } else {
    document.getElementById('login-error').classList.remove('hidden');
  }
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') hideLoginModal();
  if (e.key === 'Enter' && !document.getElementById('login-modal').classList.contains('hidden')) {
    performLogin();
  }
});

window.logout = function() {
  sessionStorage.removeItem('isLoggedIn');
  sessionStorage.removeItem('username');
  checkAuth();
  handleRoute();
};

function checkAuth() {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  const username = sessionStorage.getItem('username');

  document.getElementById('login-btn').classList.toggle('hidden', isLoggedIn);
  document.getElementById('logout-btn').classList.toggle('hidden', !isLoggedIn);
  const addBtn = document.getElementById('add-article-btn');
  if (addBtn) addBtn.classList.toggle('hidden', !isLoggedIn);
  const ud = document.getElementById('user-display');
  if (isLoggedIn) { ud.textContent = '👤 ' + username; ud.classList.remove('hidden'); }
  else ud.classList.add('hidden');
}

// ===== EDIT MODE =====

function renderEditArticle(container, id) {
  if (sessionStorage.getItem('isLoggedIn') !== 'true') {
    container.innerHTML = `<div style="padding:40px;text-align:center;color:var(--gray-60);">
      <div style="font-size:48px;margin-bottom:16px;">🔒</div>
      <h2 style="margin-bottom:8px;">Akses Ditolak</h2>
      <p>Anda harus <a href="#" onclick="showLoginModal()">login</a> untuk mengedit artikel.</p>
    </div>`;
    return;
  }

  const article = getArticleById(id);
  if (!article) { container.innerHTML = '<h1>Artikel tidak ditemukan</h1>'; return; }

  container.innerHTML = `
    <div class="edit-page-title">
      ✎ Edit Artikel
      <span class="edit-badge">Mode Edit</span>
    </div>

    <div class="edit-section">
      <div class="edit-section-label">📝 Konten Artikel</div>
      <div class="edit-mode-container">
        <div class="editor-toolbar">
          <button class="editor-btn" onclick="formatText('bold')" title="Bold"><b>B</b></button>
          <button class="editor-btn" onclick="formatText('italic')" title="Italic"><i>I</i></button>
          <button class="editor-btn" onclick="formatText('underline')" title="Underline"><u>U</u></button>
          <div class="editor-sep"></div>
          <button class="editor-btn" onclick="formatText('insertUnorderedList')">• Poin</button>
          <button class="editor-btn" onclick="formatText('insertOrderedList')">1. Nomor</button>
          <div class="editor-sep"></div>
          <button class="editor-btn" onclick="formatText('formatBlock','H2')">H2</button>
          <button class="editor-btn" onclick="formatText('formatBlock','H3')">H3</button>
          <div class="editor-sep"></div>
          <label class="editor-btn" style="cursor:pointer;">
            🖼️ Gambar
            <input type="file" accept="image/*" style="display:none;" onchange="handleFileUpload(event,'image')">
          </label>
          <label class="editor-btn" style="cursor:pointer;">
            📄 PDF
            <input type="file" accept="application/pdf" style="display:none;" onchange="handleFileUpload(event,'pdf')">
          </label>
        </div>
        <div id="editor-content" contenteditable="true">${article.content}</div>
      </div>
    </div>

    <div class="edit-section">
      <div class="edit-section-label">🏷️ Tags</div>
      <div class="tag-editor-box" id="tag-editor" onclick="document.getElementById('tag-input').focus()">
        ${article.tags.map(t => buildTagPill(t)).join('')}
        <input id="tag-input" class="tag-input" placeholder="Tambah tag, tekan Enter…" autocomplete="off">
      </div>
      <div class="tag-hint">Tekan Enter atau koma untuk menambah tag. Klik × untuk menghapus.</div>
    </div>

    <div class="edit-section">
      <div class="edit-section-label">🔗 Artikel Terkait</div>
      <div class="related-picker-box">
        <div id="related-selected" class="related-selected">
          ${article.related.map(rId => buildRelatedPill(rId)).join('')}
        </div>
        <input id="related-search" class="related-search" placeholder="Cari dan tambah artikel terkait…" autocomplete="off">
        <div id="related-dropdown" class="related-dropdown" style="display:none;"></div>
      </div>
    </div>

    <div class="editor-actions">
      <button class="btn-cancel" onclick="navigateTo('article/${article.id}')">Batal</button>
      <button class="btn-save" onclick="saveArticle('${article.id}')">💾 Simpan Perubahan</button>
    </div>
  `;

  setupTagEditor(article.tags.slice());
  setupRelatedPicker(article.related.slice(), id);
}

function buildTagPill(tag) {
  return `<span class="tag-pill" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}<span class="remove-tag" onclick="removeTag(this)" title="Hapus tag">×</span></span>`;
}

function buildRelatedPill(rId) {
  const a = getArticleById(rId);
  const title = a ? a.title : rId;
  return `<span class="related-pill" data-id="${escapeHtml(rId)}">${escapeHtml(title)}<span class="remove-related" onclick="removeRelated(this)" title="Hapus">×</span></span>`;
}

// Tag editor state
let _currentTags = [];

function setupTagEditor(initialTags) {
  _currentTags = initialTags;
  const input = document.getElementById('tag-input');

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = input.value.replace(',', '').trim();
      if (val && !_currentTags.includes(val)) {
        _currentTags.push(val);
        const pill = document.createElement('span');
        pill.className = 'tag-pill';
        pill.setAttribute('data-tag', val);
        pill.innerHTML = escapeHtml(val) + `<span class="remove-tag" title="Hapus tag">×</span>`;
        pill.querySelector('.remove-tag').addEventListener('click', function() { removeTag(this); });
        document.getElementById('tag-editor').insertBefore(pill, input);
      }
      input.value = '';
    } else if (e.key === 'Backspace' && input.value === '' && _currentTags.length > 0) {
      const pills = document.querySelectorAll('#tag-editor .tag-pill');
      if (pills.length > 0) pills[pills.length - 1].remove();
      _currentTags.pop();
    }
  });
}

window.removeTag = function(btn) {
  const pill = btn.closest('.tag-pill');
  const tag = pill.getAttribute('data-tag');
  _currentTags = _currentTags.filter(t => t !== tag);
  pill.remove();
};

// Related articles picker state
let _currentRelated = [];

function setupRelatedPicker(initialRelated, currentId) {
  _currentRelated = initialRelated;
  const input = document.getElementById('related-search');
  const dropdown = document.getElementById('related-dropdown');

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 1) { dropdown.style.display = 'none'; return; }

    const candidates = WIKI_DATA.articles.filter(a =>
      a.id !== currentId &&
      !_currentRelated.includes(a.id) &&
      (a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q))
    ).slice(0, 8);

    if (candidates.length === 0) {
      dropdown.innerHTML = `<div class="search-no-result">Tidak ada artikel ditemukan</div>`;
    } else {
      dropdown.innerHTML = candidates.map(a => {
        const meta = CATEGORY_META[a.category] || { icon: '📄' };
        return `
          <div class="related-option" onclick="addRelated('${a.id}')">
            <div class="ro-title">${escapeHtml(a.title)}</div>
            <div class="ro-cat">${meta.icon} ${escapeHtml(getCategoryById(a.category)?.label || '')}</div>
          </div>
        `;
      }).join('');
    }
    dropdown.style.display = 'block';
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.related-picker-box')) dropdown.style.display = 'none';
  });
}

window.addRelated = function(rId) {
  if (_currentRelated.includes(rId)) return;
  _currentRelated.push(rId);

  const pill = document.createElement('span');
  pill.className = 'related-pill';
  pill.setAttribute('data-id', rId);
  const a = getArticleById(rId);
  pill.innerHTML = escapeHtml(a ? a.title : rId) + `<span class="remove-related" title="Hapus">×</span>`;
  pill.querySelector('.remove-related').addEventListener('click', function() { removeRelated(this); });
  document.getElementById('related-selected').appendChild(pill);

  document.getElementById('related-search').value = '';
  document.getElementById('related-dropdown').style.display = 'none';
};

window.removeRelated = function(btn) {
  const pill = btn.closest('.related-pill');
  const id = pill.getAttribute('data-id');
  _currentRelated = _currentRelated.filter(r => r !== id);
  pill.remove();
};

window.formatText = function(command, value = null) {
  document.execCommand(command, false, value);
  document.getElementById('editor-content').focus();
};

window.handleFileUpload = function(event, type) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    document.getElementById('editor-content').focus();
    if (type === 'image') {
      document.execCommand('insertHTML', false, '<img src="' + dataUrl + '" class="preview-embed" alt="Uploaded Image">');
    } else if (type === 'pdf') {
      document.execCommand('insertHTML', false, '<br><iframe src="' + dataUrl + '" class="preview-pdf"></iframe><br>');
    }
  };
  reader.readAsDataURL(file);
};

window.saveArticle = function(id) {
  const newContent = document.getElementById('editor-content').innerHTML;

  const newTags = [...document.querySelectorAll('#tag-editor .tag-pill')]
    .map(p => p.getAttribute('data-tag'))
    .filter(Boolean);

  const newRelated = [...document.querySelectorAll('#related-selected .related-pill')]
    .map(p => p.getAttribute('data-id'))
    .filter(Boolean);

  const idx = WIKI_DATA.articles.findIndex(a => a.id === id);
  let updatedArticle = null;
  if (idx > -1) {
    WIKI_DATA.articles[idx].content = newContent;
    WIKI_DATA.articles[idx].tags = newTags;
    WIKI_DATA.articles[idx].related = newRelated;
    updatedArticle = WIKI_DATA.articles[idx];
  }

  let savedEdits = [];
  const stored = localStorage.getItem('WIKI_DATA_EDITS');
  if (stored) savedEdits = JSON.parse(stored);

  const editIdx = savedEdits.findIndex(e => e.id === id);
  const editRecord = updatedArticle 
    ? { ...updatedArticle }
    : { id, content: newContent, tags: newTags, related: newRelated };

  if (editIdx > -1) savedEdits[editIdx] = { ...savedEdits[editIdx], ...editRecord };
  else savedEdits.push(editRecord);

  localStorage.setItem('WIKI_DATA_EDITS', JSON.stringify(savedEdits));

  showToast('Artikel berhasil disimpan', 'success');
  navigateTo('article/' + id);
};

// ===== TOAST =====

function injectToastContainer() {
  const div = document.createElement('div');
  div.id = 'toast-container';
  document.body.appendChild(div);
}

function showToast(message, type = 'info') {
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, 3000);
}

// ===== NEW ARTICLE =====

function renderNewArticle(container) {
  if (sessionStorage.getItem('isLoggedIn') !== 'true') {
    container.innerHTML = `<div style="padding:40px;text-align:center;color:var(--gray-60);">
      <div style="font-size:48px;margin-bottom:16px;">🔒</div>
      <h2 style="margin-bottom:8px;">Akses Ditolak</h2>
      <p>Anda harus <a href="#" onclick="showLoginModal()">login</a> untuk menambah artikel.</p>
    </div>`;
    return;
  }

  container.innerHTML = `
    <div class="edit-page-title">
      ➕ Tambah Artikel Baru
      <span class="edit-badge" style="background:var(--emerald-light); color:var(--emerald-dark); border-color:#a7f3d0;">Mode Pembuatan</span>
    </div>

    <div class="edit-section">
      <div class="edit-section-label">📌 Judul Artikel</div>
      <input type="text" id="new-article-title" class="new-article-input" placeholder="Masukkan judul artikel..." autocomplete="off">
    </div>

    <div class="edit-section">
      <div class="edit-section-label">📂 Kategori</div>
      <select id="new-article-category" class="new-article-select">
        ${WIKI_DATA.categories.map(cat => `<option value="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</option>`).join('')}
      </select>
    </div>

    <div class="edit-section">
      <div class="edit-section-label">📝 Ringkasan (Summary)</div>
      <textarea id="new-article-summary" class="new-article-textarea" placeholder="Masukkan ringkasan singkat artikel..."></textarea>
    </div>

    <div class="edit-section">
      <div class="edit-section-label">📝 Konten Artikel</div>
      <div class="edit-mode-container">
        <div class="editor-toolbar">
          <button class="editor-btn" onclick="formatText('bold')" title="Bold"><b>B</b></button>
          <button class="editor-btn" onclick="formatText('italic')" title="Italic"><i>I</i></button>
          <button class="editor-btn" onclick="formatText('underline')" title="Underline"><u>U</u></button>
          <div class="editor-sep"></div>
          <button class="editor-btn" onclick="formatText('insertUnorderedList')">• Poin</button>
          <button class="editor-btn" onclick="formatText('insertOrderedList')">1. Nomor</button>
          <div class="editor-sep"></div>
          <button class="editor-btn" onclick="formatText('formatBlock','H2')">H2</button>
          <button class="editor-btn" onclick="formatText('formatBlock','H3')">H3</button>
          <div class="editor-sep"></div>
          <label class="editor-btn" style="cursor:pointer;">
            🖼️ Gambar
            <input type="file" accept="image/*" style="display:none;" onchange="handleFileUpload(event,'image')">
          </label>
          <label class="editor-btn" style="cursor:pointer;">
            📄 PDF
            <input type="file" accept="application/pdf" style="display:none;" onchange="handleFileUpload(event,'pdf')">
          </label>
        </div>
        <div id="editor-content" contenteditable="true"></div>
      </div>
    </div>

    <div class="edit-section">
      <div class="edit-section-label">🏷️ Tags</div>
      <div class="tag-editor-box" id="tag-editor" onclick="document.getElementById('tag-input').focus()">
        <input id="tag-input" class="tag-input" placeholder="Tambah tag, tekan Enter…" autocomplete="off">
      </div>
      <div class="tag-hint">Tekan Enter atau koma untuk menambah tag. Klik × untuk menghapus.</div>
    </div>

    <div class="edit-section">
      <div class="edit-section-label">🔗 Artikel Terkait</div>
      <div class="related-picker-box">
        <div id="related-selected" class="related-selected"></div>
        <input id="related-search" class="related-search" placeholder="Cari dan tambah artikel terkait…" autocomplete="off">
        <div id="related-dropdown" class="related-dropdown" style="display:none;"></div>
      </div>
    </div>

    <div class="editor-actions">
      <button class="btn-cancel" onclick="navigateTo('home')">Batal</button>
      <button class="btn-save" onclick="createNewArticle()">💾 Simpan Artikel Baru</button>
    </div>
  `;

  setupTagEditor([]);
  setupRelatedPicker([], null);
}

function generateSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')     // Remove non-word characters
    .replace(/[\s_-]+/g, '-')      // Replace spaces/underscores with hyphens
    .replace(/^-+|-+$/g, '');      // Trim outer hyphens
}

window.createNewArticle = function() {
  const title = document.getElementById('new-article-title').value.trim();
  const category = document.getElementById('new-article-category').value;
  const summary = document.getElementById('new-article-summary').value.trim();
  const content = document.getElementById('editor-content').innerHTML;

  if (!title) {
    showToast('Judul artikel tidak boleh kosong', 'error');
    document.getElementById('new-article-title').focus();
    return;
  }
  if (!summary) {
    showToast('Ringkasan artikel tidak boleh kosong', 'error');
    document.getElementById('new-article-summary').focus();
    return;
  }

  const slug = generateSlug(title);
  let id = slug || 'artikel-tanpa-judul';
  let count = 1;
  while (WIKI_DATA.articles.some(a => a.id === id)) {
    id = `${slug || 'artikel-tanpa-judul'}-${count}`;
    count++;
  }

  const newTags = [...document.querySelectorAll('#tag-editor .tag-pill')]
    .map(p => p.getAttribute('data-tag'))
    .filter(Boolean);

  const newRelated = [...document.querySelectorAll('#related-selected .related-pill')]
    .map(p => p.getAttribute('data-id'))
    .filter(Boolean);

  const newArticle = {
    id,
    title,
    category,
    summary,
    content,
    tags: newTags,
    related: newRelated
  };

  WIKI_DATA.articles.push(newArticle);

  let savedEdits = [];
  const stored = localStorage.getItem('WIKI_DATA_EDITS');
  if (stored) savedEdits = JSON.parse(stored);
  savedEdits.push(newArticle);
  localStorage.setItem('WIKI_DATA_EDITS', JSON.stringify(savedEdits));

  populateSidebars();

  showToast('Artikel baru berhasil ditambahkan', 'success');
  navigateTo('article/' + id);
};
