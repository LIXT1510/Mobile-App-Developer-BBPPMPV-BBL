/**
 * FABS – App Logic & Fitur Pencarian Lengkap
 * BBPPMPV BBL
 */

let activeSearchTab = 'all';

/* ==================== POPUP ==================== */
function closePopup() {
  const overlay = document.getElementById('popup-overlay');
  const wrapper = document.getElementById('main-wrapper');
  overlay.style.opacity = '0';
  overlay.style.transition = 'opacity .35s';
  setTimeout(() => {
    overlay.style.display = 'none';
    wrapper.style.display = 'flex';
    wrapper.style.opacity = '0';
    wrapper.style.transition = 'opacity .3s';
    setTimeout(() => { wrapper.style.opacity = '1'; }, 50);
  }, 350);
}

/* ==================== SIDEBAR TOGGLE ==================== */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('collapsed');
}

/* ==================== DROPDOWN NAVIGATION ==================== */
function toggleDropdown(id, navItem) {
  const submenu = document.getElementById(id);
  const isOpen  = submenu.classList.contains('open');

  // Tutup semua sub-menu lain
  document.querySelectorAll('.sub-menu').forEach(m => m.classList.remove('open'));
  document.querySelectorAll('.nav-item.has-dropdown').forEach(n => n.classList.remove('open'));

  if (!isOpen) {
    submenu.classList.add('open');
    if (navItem) navItem.classList.add('open');
  }
}

function scrollToNav(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ==================== PAGE NAVIGATION ==================== */
function showPage(pageId, navItem) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  closeSuggestions();

  if (pageId === 'dashboard') {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const dashNav = document.querySelector('.nav-item:first-child');
    if (dashNav) dashNav.classList.add('active');
  }
}

/* ==================== DRIVE FOLDER VIEWER ==================== */
function showDrive(kategori, periode) {
  document.getElementById('bc-kategori').textContent = kategori;
  document.getElementById('bc-periode').textContent  = periode;
  document.getElementById('drive-title').textContent = `${kategori} – ${periode}`;

  // rawLink = URL Google Drive asli, dipakai langsung untuk tombol
  const rawLink  = (DRIVE_LINKS[kategori] && DRIVE_LINKS[kategori][periode]) || "";
  const embedUrl = toEmbedUrl(rawLink);

  const iframe   = document.getElementById('drive-iframe');
  const loading  = document.getElementById('drive-loading');
  const noMsg    = document.getElementById('no-drive-msg');
  const errorMsg = document.getElementById('drive-error-msg');
  const openBtn  = document.getElementById('drive-open-link');

  // Reset semua state
  iframe.style.display  = 'none';
  noMsg.style.display   = 'none';
  if (errorMsg) errorMsg.style.display = 'none';
  loading.style.display = 'flex';
  iframe.src            = '';

  // Tombol "Buka di Google Drive" SELALU pakai rawLink asli (bukan embed URL)
  if (rawLink) {
    openBtn.href          = rawLink;
    openBtn.target        = '_blank';
    openBtn.style.display = 'flex';
  } else {
    openBtn.style.display = 'none';
  }

  if (embedUrl) {
    // Tampilkan iframe langsung tanpa deteksi timing (tidak andal)
    iframe.onload = function () {
      loading.style.display = 'none';
      iframe.style.display  = 'block';
    };
    iframe.onerror = function () {
      loading.style.display = 'none';
      iframe.style.display  = 'none';
      if (errorMsg) {
        document.getElementById('err-kategori').textContent = kategori;
        document.getElementById('err-periode').textContent  = periode;
        document.getElementById('err-open-btn').href        = rawLink;
        errorMsg.style.display = 'flex';
      }
    };
    iframe.src = embedUrl;
  } else {
    // Tidak ada link sama sekali di config
    loading.style.display = 'none';
    document.getElementById('no-drive-label').textContent = `${kategori} – ${periode}`;
    noMsg.style.display   = 'flex';
    openBtn.style.display = 'none';
  }

  showPage('drive');
}

/* ==================== HELPER IKON TIPE DOKUMEN ==================== */
function getFileIcon(tipe) {
  switch ((tipe || '').toLowerCase()) {
    case 'pdf':
      return { cls: 'fa-solid fa-file-pdf text-red',   label: 'PDF' };
    case 'excel': case 'xlsx': case 'xls':
      return { cls: 'fa-solid fa-file-excel text-green', label: 'Excel' };
    case 'word': case 'docx': case 'doc':
      return { cls: 'fa-solid fa-file-word text-blue',  label: 'Word' };
    case 'folder':
      return { cls: 'fa-solid fa-folder',               label: 'Folder', style: 'color:#f5a623' };
    default:
      return { cls: 'fa-solid fa-file-lines',           label: 'File' };
  }
}

/* ==================== LIVE AUTOCOMPLETE SEARCH ==================== */
const searchInput  = document.getElementById('search-input');
const suggestBox   = document.getElementById('search-suggestions');
const clearBtn     = document.getElementById('search-clear-btn');

let searchDebounce;

if (searchInput) {
  searchInput.addEventListener('input', function () {
    const val = this.value.trim();
    clearBtn.style.display = val ? 'block' : 'none';
    if (!val) { closeSuggestions(); return; }

    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => showLiveSuggestions(val), 220);
  });

  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && this.value.trim()) {
      closeSuggestions();
      bukaPencarianKatalog(this.value.trim());
    }
    if (e.key === 'Escape') clearSearchInput();
  });
}

document.addEventListener('click', function (e) {
  const wrap = document.querySelector('.topbar-search-container');
  if (wrap && !wrap.contains(e.target)) closeSuggestions();
});

function clearSearchInput() {
  if (searchInput) { searchInput.value = ''; searchInput.focus(); }
  if (clearBtn) clearBtn.style.display = 'none';
  closeSuggestions();
}

function closeSuggestions() {
  if (suggestBox) suggestBox.classList.remove('open');
}

function showLiveSuggestions(query) {
  const q = query.toLowerCase();

  // Cocokkan dari katalog dokumen
  const matchedDocs = DAFTAR_DOKUMEN.filter(d =>
    d.nama.toLowerCase().includes(q) ||
    d.kategori.toLowerCase().includes(q) ||
    d.periode.toLowerCase().includes(q)
  );

  // Cocokkan folder/kategori
  const matchedFolders = [];
  const kategoriList = Object.keys(DRIVE_LINKS);
  const periodeList  = ['TW I', 'TW II', 'TW III', 'TW IV', 'Tahunan'];

  kategoriList.forEach(kat => {
    periodeList.forEach(per => {
      if (`${kat} ${per}`.toLowerCase().includes(q)) {
        matchedFolders.push({ kategori: kat, periode: per });
      }
    });
  });

  if (!matchedDocs.length && !matchedFolders.length) {
    suggestBox.innerHTML = `
      <div style="padding:18px;text-align:center;color:var(--text-muted);font-size:.85rem;">
        Tidak ada hasil untuk "<strong>${escapeHtml(query)}</strong>"
      </div>`;
    suggestBox.classList.add('open');
    return;
  }

  let html = '';

  if (matchedDocs.length) {
    html += `<div class="sugg-section-title"><i class="fa-solid fa-file"></i> Dokumen (${matchedDocs.length})</div>`;
    matchedDocs.slice(0, 5).forEach(d => {
      const ic = getFileIcon(d.tipe);
      html += `
        <div class="sugg-item" onclick="pilihSaranDokumen(${d.id})">
          <i class="${ic.cls}" ${ic.style ? `style="${ic.style}"` : ''}></i>
          <div class="sugg-info">
            <strong>${highlightMatch(escapeHtml(d.nama), query)}</strong>
            <small>${d.kategori} · ${d.periode} · ${d.tanggal || ''}</small>
          </div>
          <span class="sugg-pill">${d.periode}</span>
        </div>`;
    });
  }

  if (matchedFolders.length) {
    html += `<div class="sugg-section-title"><i class="fa-solid fa-folder"></i> Folder (${matchedFolders.length})</div>`;
    matchedFolders.slice(0, 4).forEach(f => {
      html += `
        <div class="sugg-item" onclick="pilihSaranFolder('${f.kategori}','${f.periode}')">
          <i class="fa-solid fa-folder" style="color:#f5a623;"></i>
          <div class="sugg-info">
            <strong>${escapeHtml(f.kategori)}</strong>
            <small>Periode: ${f.periode}</small>
          </div>
          <span class="sugg-pill">Buka Folder</span>
        </div>`;
    });
  }

  html += `
    <div class="sugg-footer" onclick="bukaPencarianKatalog('${escapeHtml(query)}')">
      <i class="fa-solid fa-magnifying-glass"></i>
      Lihat semua hasil untuk "<strong>${escapeHtml(query)}</strong>" »
    </div>`;

  suggestBox.innerHTML = html;
  suggestBox.classList.add('open');
}

function pilihSaranDokumen(docId) {
  closeSuggestions();
  bukaDokumenById(docId);
}

function pilihSaranFolder(kategori, periode) {
  closeSuggestions();
  showDrive(kategori, periode);
}

/* ==================== HALAMAN PENCARIAN LENGKAP ==================== */
function bukaPencarianKatalog(query) {
  if (searchInput) searchInput.value = query || '';
  if (clearBtn) clearBtn.style.display = query ? 'block' : 'none';
  document.getElementById('search-query-label').textContent = query || 'Semua Dokumen';

  // Reset filter
  document.getElementById('filter-kategori').value = 'ALL';
  document.getElementById('filter-periode').value  = 'ALL';
  document.getElementById('filter-tipe').value     = 'ALL';

  applyFilters();
  showPage('search');
}

function focusSearch() {
  if (searchInput) { searchInput.focus(); searchInput.select(); }
}

function bukaSemuaFolder() {
  bukaPencarianKatalog('');
  setSearchTab('folder', document.querySelector('.filter-tab[data-tab="folder"]'));
}

function setSearchTab(tab, btn) {
  activeSearchTab = tab;
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  applyFilters();
}

function applyFilters() {
  const q         = (searchInput ? searchInput.value : '').trim().toLowerCase();
  const katFilter = document.getElementById('filter-kategori').value;
  const perFilter = document.getElementById('filter-periode').value;
  const tipFilter = document.getElementById('filter-tipe').value;

  // Filter dokumen
  const docs = DAFTAR_DOKUMEN.filter(d => {
    const mQ   = !q || d.nama.toLowerCase().includes(q) || d.kategori.toLowerCase().includes(q) || d.periode.toLowerCase().includes(q);
    const mKat = katFilter === 'ALL' || d.kategori === katFilter;
    const mPer = perFilter === 'ALL' || d.periode  === perFilter;
    const mTip = tipFilter === 'ALL' || d.tipe     === tipFilter;
    return mQ && mKat && mPer && mTip;
  });

  // Filter folder
  const folders = [];
  Object.keys(DRIVE_LINKS).forEach(kat => {
    ['TW I','TW II','TW III','TW IV','Tahunan'].forEach(per => {
      const mQ   = !q || `${kat} ${per}`.toLowerCase().includes(q);
      const mKat = katFilter === 'ALL' || kat === katFilter;
      const mPer = perFilter === 'ALL' || per === perFilter;
      const mTip = tipFilter === 'ALL' || tipFilter === 'folder';
      if (mQ && mKat && mPer && mTip) folders.push({ kategori: kat, periode: per });
    });
  });

  const showDocs    = activeSearchTab === 'all' || activeSearchTab === 'dokumen';
  const showFolders = activeSearchTab === 'all' || activeSearchTab === 'folder';

  const container  = document.getElementById('search-results-container');
  const countBadge = document.getElementById('search-count-badge');
  container.innerHTML = '';

  const totalCount = (showDocs ? docs.length : 0) + (showFolders ? folders.length : 0);
  countBadge.textContent = `${totalCount} item ditemukan`;

  if (totalCount === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:60px 20px;background:white;border-radius:14px;box-shadow:var(--shadow);">
        <i class="fa-solid fa-magnifying-glass" style="font-size:3rem;color:#b8c9e0;margin-bottom:14px;display:block;"></i>
        <h3 style="color:var(--primary);margin-bottom:8px;">Tidak ada hasil ditemukan</h3>
        <p style="color:var(--text-muted);font-size:.88rem;">Coba kata kunci lain atau ubah filter di atas.</p>
      </div>`;
    return;
  }

  // Kartu Dokumen
  if (showDocs) {
    docs.forEach(d => {
      const ic   = getFileIcon(d.tipe);
      const card = document.createElement('div');
      card.className = 'search-doc-card';
      card.innerHTML = `
        <div class="doc-card-top">
          <div class="doc-icon-wrap">
            <i class="${ic.cls}" ${ic.style ? `style="${ic.style}"` : ''}></i>
          </div>
          <div class="doc-card-info">
            <strong>${escapeHtml(d.nama)}</strong>
            <div class="doc-meta">
              <span><i class="fa-solid fa-folder"></i> ${d.kategori}</span>
              <span><i class="fa-solid fa-calendar"></i> ${d.tanggal || '-'}</span>
              <span><i class="fa-solid fa-hard-drive"></i> ${d.ukuran || '-'}</span>
            </div>
          </div>
        </div>
        <div class="doc-card-actions">
          <div class="doc-tags">
            <span class="doc-tag">${d.periode}</span>
            <span class="doc-tag" style="background:#e0f2fe;color:#0284c7;">${ic.label}</span>
          </div>
          <button class="btn-view-doc" onclick="bukaDokumenById(${d.id})">
            <i class="fa-solid fa-eye"></i> Pratinjau
          </button>
        </div>`;
      container.appendChild(card);
    });
  }

  // Kartu Folder
  if (showFolders) {
    folders.forEach(f => {
      const card = document.createElement('div');
      card.className = 'search-doc-card';
      card.style.borderLeft = '4px solid var(--accent)';
      card.innerHTML = `
        <div class="doc-card-top">
          <div class="doc-icon-wrap" style="background:#fff9eb;">
            <i class="fa-solid fa-folder-open" style="color:var(--accent);"></i>
          </div>
          <div class="doc-card-info">
            <strong>Folder ${f.kategori} – ${f.periode}</strong>
            <div class="doc-meta">
              <span><i class="fa-solid fa-layer-group"></i> ${f.kategori}</span>
              <span><i class="fa-solid fa-clock"></i> Periode ${f.periode}</span>
            </div>
          </div>
        </div>
        <div class="doc-card-actions">
          <div class="doc-tags">
            <span class="doc-tag" style="background:#fff3d6;color:#b45309;">Folder Drive</span>
          </div>
          <button class="btn-view-doc" onclick="showDrive('${f.kategori}','${f.periode}')"
            style="background:var(--accent);color:#33200a;">
            <i class="fa-solid fa-folder-open"></i> Buka Folder
          </button>
        </div>`;
      container.appendChild(card);
    });
  }
}

/* ==================== MODAL PREVIEW / VIEW DOKUMEN ==================== */
function bukaDokumenById(id) {
  const doc = DAFTAR_DOKUMEN.find(d => d.id === id);
  if (!doc) return;

  const modal       = document.getElementById('doc-modal');
  const iframe      = document.getElementById('modal-doc-iframe');
  const placeholder = document.getElementById('modal-doc-placeholder');
  const icon        = document.getElementById('modal-doc-icon');
  const title       = document.getElementById('modal-doc-title');
  const meta        = document.getElementById('modal-doc-meta');
  const openLink    = document.getElementById('modal-doc-open');

  title.textContent = doc.nama;
  meta.textContent  = `${doc.kategori} · ${doc.periode} · ${doc.ukuran || ''}`;

  const ic = getFileIcon(doc.tipe);
  icon.className = ic.cls;
  if (ic.style) icon.style.cssText = ic.style;

  // Cek apakah ada link spesifik file, jika belum gunakan link folder dari kategori & periode terkait
  const folderLink = (DRIVE_LINKS[doc.kategori] && DRIVE_LINKS[doc.kategori][doc.periode]) || "";
  const targetLink = doc.link || folderLink;
  const embedUrl   = toEmbedUrl(targetLink);
  const origLink   = getOriginalLink(targetLink);

  if (embedUrl) {
    // Ada link Google Drive (baik file atau folder) -> Tampilkan langsung di viewer iframe
    iframe.style.display  = 'none';
    placeholder.style.display = 'none';
    const modalLoading = document.getElementById('modal-loading');
    if (modalLoading) modalLoading.style.display = 'flex';

    iframe.src            = embedUrl;
    openLink.href         = origLink;
    openLink.style.display = 'flex';
  } else {
    // Jika benar-benar belum ada link sama sekali
    iframe.style.display      = 'none';
    openLink.style.display    = 'none';
    placeholder.style.display = 'flex';

    const tipeLabel = {
      pdf: 'Dokumen PDF', excel: 'Spreadsheet Excel',
      word: 'Dokumen Word', folder: 'Folder Drive'
    }[doc.tipe] || 'Dokumen';

    placeholder.innerHTML = `
      <div class="doc-preview-card">
        <div class="dpc-header">
          <div class="dpc-icon-wrap">
            <i class="${ic.cls}" style="color:white"></i>
          </div>
          <div class="dpc-title">
            <h4>${escapeHtml(doc.nama)}</h4>
            <span><span style="background:rgba(255,255,255,.2);border-radius:20px;padding:2px 10px;font-size:.72rem;font-weight:700;">${tipeLabel}</span></span>
          </div>
        </div>
        <div class="dpc-body">
          <div class="dpc-row"><i class="fa-solid fa-layer-group"></i><strong>Kategori</strong><span>${doc.kategori}</span></div>
          <div class="dpc-row"><i class="fa-solid fa-calendar-days"></i><strong>Periode</strong><span>${doc.periode}</span></div>
          <div class="dpc-row"><i class="fa-solid fa-clock"></i><strong>Tanggal</strong><span>${doc.tanggal || '–'}</span></div>
          <div class="dpc-row"><i class="fa-solid fa-hard-drive"></i><strong>Ukuran</strong><span>${doc.ukuran || '–'}</span></div>
        </div>
        <div class="dpc-footer">
          <div class="dpc-no-link-msg">
            <i class="fa-solid fa-circle-info"></i>
            Link Google Drive untuk folder <strong>${doc.kategori} - ${doc.periode}</strong> belum dimasukkan.
          </div>
        </div>
      </div>`;
  }

  modal.classList.add('open');
}

function closeDocModal() {
  const modal  = document.getElementById('doc-modal');
  const iframe = document.getElementById('modal-doc-iframe');
  const modalLoading = document.getElementById('modal-loading');
  modal.classList.remove('open');
  if (iframe) {
    iframe.src = '';
    iframe.style.display = 'none';
  }
  if (modalLoading) modalLoading.style.display = 'none';
}

// Tutup modal ketika klik di luar box
document.addEventListener('click', function (e) {
  const modal = document.getElementById('doc-modal');
  if (modal && e.target === modal) closeDocModal();
});

/* ==================== UTILS ==================== */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function highlightMatch(str, query) {
  if (!query) return str;
  const regex = new RegExp(`(${escapeHtml(query)})`, 'gi');
  return str.replace(regex, '<mark style="background:#fff3c4;border-radius:3px;padding:0 2px;">$1</mark>');
}
