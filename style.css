
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap');

:root {
  --bg: #090914;
  --bg-soft: #101020;
  --surface: #151528;
  --surface-2: #1b1b32;
  --surface-3: #22223b;
  --text: #f5f3ff;
  --muted: #9998b5;
  --primary: #a78bfa;
  --primary-2: #8b5cf6;
  --accent: #e879f9;
  --border: rgba(190, 170, 255, .14);
  --success: #4ade80;
  --danger: #fb7185;
  --shadow: 0 25px 80px rgba(0, 0, 0, .35);
  --radius: 20px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  min-height: 100vh;
  overflow-x: hidden;
  background: var(--bg);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  line-height: 1.6;
}

body.modal-open {
  overflow: hidden;
}

button,
input,
textarea,
select {
  font: inherit;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
  opacity: .55;
}

a {
  color: inherit;
  text-decoration: none;
}

img,
video {
  max-width: 100%;
}

.hidden {
  display: none !important;
}

.wrap {
  width: min(1180px, calc(100% - 48px));
  margin-inline: auto;
}

/* LATAR */
.ambient {
  position: fixed;
  z-index: -1;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  filter: blur(120px);
  opacity: .14;
  pointer-events: none;
}

.ambient-a {
  top: 100px;
  left: -180px;
  background: #7c3aed;
}

.ambient-b {
  top: 550px;
  right: -200px;
  background: #db2777;
}

/* HEADER */
.topbar {
  position: sticky;
  z-index: 50;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 76px;
  padding: 12px max(24px, calc((100% - 1180px) / 2));
  border-bottom: 1px solid var(--border);
  background: rgba(9, 9, 20, .84);
  backdrop-filter: blur(22px);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -.7px;
}

.brand b {
  color: var(--primary);
}

.brand-mark {
  display: grid;
  width: 37px;
  height: 37px;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, .18);
  border-radius: 12px;
  background: linear-gradient(135deg, #a78bfa, #7c3aed);
  color: white;
  box-shadow: 0 5px 24px rgba(139, 92, 246, .3);
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 34px;
}

.desktop-nav a {
  color: var(--muted);
  font-size: 13px;
  font-weight: 600;
  transition: .2s;
}

.desktop-nav a:hover,
.desktop-nav a.active {
  color: var(--text);
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.icon-btn,
.admin-open {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
  color: var(--text);
}

.icon-btn {
  width: 40px;
  font-size: 19px;
}

.admin-open {
  gap: 8px;
  padding: 0 15px;
  font-size: 12px;
  font-weight: 700;
}

.admin-open:hover,
.icon-btn:hover {
  border-color: var(--primary);
  background: var(--surface-2);
}

.lock {
  color: var(--primary);
}

/* HERO */
.hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  gap: 40px;
  min-height: 590px;
  padding-top: 65px;
  padding-bottom: 75px;
}

.hero-copy {
  position: relative;
  z-index: 2;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--primary);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.pulse,
.live-dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 12px var(--success);
}

.hero h1 {
  margin-top: 25px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(43px, 6vw, 75px);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -4px;
}

.hero h1 span,
.section-heading h2 span,
.popular-strip h2 span,
.login-dialog h2 span,
.admin-header h2 span {
  color: var(--primary);
}

.hero-text {
  max-width: 510px;
  margin-top: 22px;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.9;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 13px;
  margin-top: 30px;
}

.primary-btn,
.ghost-btn,
.outline-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 48px;
  padding: 0 20px;
  border-radius: 13px;
  font-size: 12px;
  font-weight: 800;
  transition: .2s;
}

.primary-btn {
  border: 1px solid transparent;
  background: linear-gradient(120deg, #a78bfa, #8b5cf6);
  color: white;
  box-shadow: 0 9px 28px rgba(139, 92, 246, .2);
}

.primary-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(139, 92, 246, .35);
}

.ghost-btn,
.outline-btn {
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, .025);
  color: var(--text);
}

.ghost-btn:hover,
.outline-btn:hover {
  border-color: var(--primary);
  background: var(--surface);
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-top: 48px;
}

.hero-stats > div {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.hero-stats > div > b {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 25px;
}

.hero-stats > div > span {
  color: var(--muted);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.hero-stats > i {
  width: 1px;
  height: 35px;
  background: var(--border);
}

.online-status {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--success);
  font-family: 'DM Sans', sans-serif;
  font-size: 13px !important;
  letter-spacing: 0 !important;
}

.online-status span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 10px var(--success);
}

/* ILUSTRASI HERO */
.hero-art {
  position: relative;
  display: grid;
  min-height: 390px;
  place-items: center;
}

.hero-core {
  position: relative;
  z-index: 2;
  display: flex;
  width: 230px;
  height: 230px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, .22);
  border-radius: 42px;
  background: linear-gradient(145deg, #34245d, #171329 65%);
  box-shadow: 0 25px 100px rgba(139, 92, 246, .24);
  transform: rotate(-7deg);
}

.hero-core > span {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 43px;
  font-weight: 700;
}

.hero-core small {
  color: #c4b5fd;
  font-size: 9px;
  letter-spacing: 3px;
}

.core-play {
  display: grid;
  width: 43px;
  height: 43px;
  margin-top: 16px;
  place-items: center;
  border-radius: 50%;
  background: var(--primary);
  color: white;
}

.core-shine {
  position: absolute;
  top: -80px;
  left: -50px;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: rgba(255, 255, 255, .09);
  filter: blur(15px);
}

.orbit {
  position: absolute;
  width: 330px;
  height: 180px;
  border: 1px solid rgba(167, 139, 250, .25);
  border-radius: 50%;
  transform: rotate(-30deg);
}

.orbit-two {
  width: 390px;
  height: 260px;
  transform: rotate(55deg);
  border-color: rgba(232, 121, 249, .17);
}

.float-tag {
  position: absolute;
  z-index: 3;
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: rgba(21, 21, 40, .88);
  color: var(--text);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
  box-shadow: var(--shadow);
}

.tag-one {
  top: 45px;
  right: 5px;
}

.tag-two {
  bottom: 50px;
  left: 0;
}

/* KOLEKSI */
.toolbar-section {
  padding-top: 70px;
  padding-bottom: 85px;
  border-top: 1px solid var(--border);
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
}

.section-heading h2,
.popular-strip h2 {
  margin-top: 9px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(30px, 4vw, 43px);
  line-height: 1.2;
  letter-spacing: -1.8px;
}

.view-label {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 13px;
  border: 1px solid var(--border);
  border-radius: 30px;
  color: var(--muted);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
}

.toolbar {
  display: flex;
  gap: 12px;
  margin-top: 30px;
}

.searchbox {
  display: flex;
  min-width: 0;
  flex: 1;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  border: 1px solid var(--border);
  border-radius: 13px;
  background: var(--surface);
}

.searchbox > span {
  color: var(--primary);
  font-size: 25px;
}

.searchbox input {
  width: 100%;
  min-height: 49px;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--text);
  font-size: 12px;
}

.searchbox input::placeholder {
  color: #77768f;
}

.toolbar select,
.category-form input {
  min-height: 49px;
  padding: 0 15px;
  border: 1px solid var(--border);
  border-radius: 13px;
  outline: 0;
  background: var(--surface);
  color: var(--text);
  font-size: 12px;
}

.toolbar select option {
  background: var(--surface);
}

.category-row {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 22px;
}

.chip {
  min-height: 34px;
  padding: 0 15px;
  border: 1px solid var(--border);
  border-radius: 30px;
  background: transparent;
  color: var(--muted);
  font-size: 11px;
  font-weight: 700;
  transition: .2s;
}

.chip:hover,
.chip.active {
  border-color: var(--primary);
  background: rgba(167, 139, 250, .13);
  color: var(--text);
}

.result-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 28px 0 17px;
  color: var(--muted);
  font-size: 11px;
}

.text-btn {
  border: 0;
  background: transparent;
  color: var(--primary);
  font-size: 11px;
  font-weight: 700;
}

.text-btn:hover {
  color: var(--accent);
}

/* KARTU VIDEO */
.video-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.video-card {
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 17px;
  background: var(--surface);
  transition: transform .25s, border-color .25s, box-shadow .25s;
}

.video-card:hover {
  transform: translateY(-5px);
  border-color: rgba(167, 139, 250, .5);
  box-shadow: 0 18px 45px rgba(0, 0, 0, .22);
}

.video-card-thumb {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 0;
  background: var(--surface-2);
}

.video-card-thumb img,
.video-card-thumb video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .4s;
}

.video-card:hover .video-card-thumb img {
  transform: scale(1.05);
}

.video-card-thumb::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 50%, rgba(0, 0, 0, .45));
  content: "";
  pointer-events: none;
}

.play-overlay {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: 50%;
  display: grid;
  width: 46px;
  height: 46px;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, .5);
  border-radius: 50%;
  background: rgba(139, 92, 246, .8);
  color: white;
  transform: translate(-50%, -50%);
}

.video-card-body {
  padding: 16px;
}

.video-card-category {
  color: var(--primary);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.3px;
  text-transform: uppercase;
}

.video-card-title {
  display: -webkit-box;
  overflow: hidden;
  margin-top: 7px;
  color: var(--text);
  font-family: 'Space Grotesk', sans-serif;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.video-card-caption {
  display: -webkit-box;
  overflow: hidden;
  margin-top: 7px;
  color: var(--muted);
  font-size: 11px;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.video-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 15px;
  color: var(--muted);
  font-size: 10px;
}

.favorite-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 10px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface-2);
  color: var(--muted);
  font-size: 11px;
}

.favorite-btn.active,
.favorite-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.loading-card,
.empty-state {
  display: flex;
  min-height: 210px;
  grid-column: 1 / -1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px dashed var(--border);
  border-radius: 18px;
  color: var(--muted);
  text-align: center;
}

.empty-icon {
  color: var(--primary);
  font-size: 38px;
}

.empty-state h3 {
  color: var(--text);
}

.empty-state p {
  max-width: 340px;
  font-size: 12px;
}

/* FAVORIT */
.popular-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  margin-bottom: 80px;
  padding: 35px;
  border: 1px solid var(--border);
  border-radius: 23px;
  background: linear-gradient(110deg, rgba(124, 58, 237, .13), rgba(232, 121, 249, .04));
}

.popular-strip p {
  margin-top: 10px;
  color: var(--muted);
  font-size: 12px;
}

/* FOOTER */
.footer {
  display: flex;
  min-height: 90px;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px max(24px, calc((100% - 1180px) / 2));
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 10px;
}

.footer > span b {
  color: var(--primary);
}

.small-brand {
  font-size: 14px;
}

.small-brand .brand-mark {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  font-size: 13px;
}

/* MODAL */
.modal-backdrop {
  position: fixed;
  z-index: 100;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  padding: 25px;
  background: rgba(3, 3, 10, .82);
  backdrop-filter: blur(12px);
}

.close-btn {
  display: grid;
  width: 38px;
  height: 38px;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 11px;
  background: var(--surface-2);
  color: var(--text);
  font-size: 23px;
  line-height: 1;
}

.close-btn:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.video-dialog,
.login-dialog,
.admin-dialog {
  position: relative;
  width: min(900px, 100%);
  max-height: calc(100vh - 50px);
  overflow-y: auto;
  border: 1px solid var(--border);
  border-radius: 22px;
  background: var(--bg-soft);
  box-shadow: var(--shadow);
}

.video-dialog > .close-btn,
.login-dialog > .close-btn {
  position: absolute;
  z-index: 5;
  top: 13px;
  right: 13px;
}

.player-wrap {
  display: grid;
  min-height: 220px;
  max-height: 520px;
  place-items: center;
  overflow: hidden;
  background: #000;
}

.player-wrap video {
  display: block;
  width: 100%;
  max-height: 520px;
  aspect-ratio: 16 / 9;
  background: #000;
  object-fit: contain;
}

.video-detail-body {
  padding: 25px;
}

.detail-top {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 20px;
}

.detail-top h2 {
  margin-top: 6px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 25px;
  line-height: 1.3;
}

.detail-caption,
.detail-description p {
  margin-top: 12px;
  color: var(--muted);
  font-size: 13px;
  white-space: pre-wrap;
}

.detail-description {
  margin-top: 25px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

.detail-description h3,
.comments-heading h3 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 16px;
}

.comments-area {
  margin-top: 28px;
  padding-top: 22px;
  border-top: 1px solid var(--border);
}

.comments-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.comments-heading span {
  color: var(--muted);
  font-size: 11px;
}

.comment-list {
  display: grid;
  gap: 12px;
  margin-top: 18px;
}

.comment-item {
  padding: 13px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
}

.comment-item p {
  margin-top: 5px;
  color: var(--muted);
  font-size: 12px;
}

.admin-comment-entry {
  display: flex;
  gap: 10px;
  margin-top: 18px;
}

.admin-comment-entry textarea,
.editor-panel textarea,
.editor-panel input,
.editor-panel select,
.login-dialog input {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 11px;
  outline: 0;
  background: var(--surface);
  color: var(--text);
}

.admin-comment-entry textarea {
  min-height: 45px;
  padding: 11px;
  resize: vertical;
  font-size: 12px;
}

/* LOGIN */
.login-dialog {
  width: min(430px, 100%);
  padding: 38px;
}

.login-symbol {
  display: grid;
  width: 54px;
  height: 54px;
  margin-bottom: 25px;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: linear-gradient(135deg, #34245d, #171329);
  font-family: 'Space Grotesk', sans-serif;
  font-size: 25px;
  font-weight: 700;
}

.login-symbol span {
  color: var(--primary);
}

.login-dialog h2 {
  margin-top: 9px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 32px;
}

.login-dialog > p {
  margin-top: 8px;
  color: var(--muted);
  font-size: 12px;
}

.login-dialog form {
  display: grid;
  gap: 17px;
  margin-top: 25px;
}

.login-dialog label,
.editor-panel label {
  display: grid;
  gap: 7px;
  color: var(--muted);
  font-size: 11px;
  font-weight: 700;
}

.login-dialog input,
.editor-panel input,
.editor-panel select {
  min-height: 45px;
  padding: 0 12px;
  font-size: 12px;
}

.login-dialog input:focus,
.editor-panel input:focus,
.editor-panel textarea:focus,
.editor-panel select:focus,
.category-form input:focus {
  border-color: var(--primary);
}

.full-btn {
  width: 100%;
  margin-top: 5px;
}

.secure-note {
  margin-top: 20px;
  color: var(--muted);
  font-size: 10px;
  text-align: center;
}

/* ADMIN */
.admin-dialog {
  width: min(1100px, 100%);
  padding: 27px;
}

.admin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.admin-header h2 {
  margin-top: 5px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 28px;
}

.admin-head-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.admin-status {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--success);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
}

.admin-status i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--success);
}

.admin-tabs {
  display: flex;
  gap: 7px;
  margin-top: 25px;
  padding-bottom: 13px;
  border-bottom: 1px solid var(--border);
}

.tab-btn {
  min-height: 38px;
  padding: 0 16px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: var(--muted);
  font-size: 11px;
  font-weight: 700;
}

.tab-btn:hover,
.tab-btn.active {
  border-color: var(--border);
  background: var(--surface-2);
  color: var(--text);
}

.admin-content {
  padding-top: 22px;
}

.admin-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
}

.editor-panel,
.manager-panel {
  min-width: 0;
  padding: 19px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: rgba(255, 255, 255, .018);
}

.editor-panel {
  display: grid;
  align-content: start;
  gap: 15px;
}

.panel-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 3px;
}

.panel-title h3 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 15px;
}

.panel-title > span,
.required-note,
.editor-panel small {
  color: var(--muted);
  font-size: 9px;
}

.editor-panel textarea {
  min-height: 90px;
  padding: 12px;
  resize: vertical;
  font-size: 12px;
}

.editor-panel input[type="file"] {
  height: auto;
  padding: 11px;
}

.editor-panel small {
  line-height: 1.5;
}

.form-row {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.compact {
  min-height: 39px;
  padding-inline: 14px;
  font-size: 10px;
}

.preview-box {
  display: grid;
  gap: 10px;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: #000;
}

.preview-box video,
.preview-box img {
  width: 100%;
  max-height: 220px;
  border-radius: 8px;
  object-fit: contain;
}

.admin-video-list,
.admin-category-list,
.top-videos {
  display: grid;
  gap: 10px;
  margin-top: 15px;
}

.admin-video-item,
.admin-category-item,
.top-video-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
}

.admin-video-item h4,
.admin-category-item h4 {
  overflow-wrap: anywhere;
  font-size: 12px;
}

.admin-video-item p {
  margin-top: 3px;
  color: var(--muted);
  font-size: 10px;
}

.admin-item-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.admin-item-actions button {
  min-height: 30px;
  padding: 0 9px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface-2);
  color: var(--text);
  font-size: 10px;
}

.admin-item-actions button:hover {
  border-color: var(--primary);
}

.admin-item-actions .delete-btn {
  color: var(--danger);
}

.category-form {
  display: flex;
  gap: 10px;
  max-width: 550px;
}

.category-form input {
  min-width: 0;
  flex: 1;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 13px;
}

.stat-card {
  display: grid;
  gap: 8px;
  padding: 20px;
  border: 1px solid var(--border);
  border-radius: 15px;
  background: var(--surface);
}

.stat-card span {
  color: var(--muted);
  font-size: 11px;
}

.stat-card b {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 29px;
}

.stats-title {
  margin-top: 27px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 16px;
}

.top-video-item {
  color: var(--text);
  font-size: 12px;
}

.top-video-item span {
  color: var(--muted);
  font-size: 10px;
}

/* PESAN DAN LOADING */
.form-message {
  min-height: 18px;
  color: var(--muted);
  font-size: 11px;
}

.form-message.error {
  color: var(--danger);
}

.form-message.success {
  color: var(--success);
}

.toast {
  position: fixed;
  z-index: 200;
  right: 22px;
  bottom: 22px;
  max-width: min(380px, calc(100% - 44px));
  padding: 14px 18px;
  border: 1px solid var(--border);
  border-radius: 13px;
  background: var(--surface-2);
  color: var(--text);
  font-size: 12px;
  box-shadow: var(--shadow);
  animation: toast-in .25s ease;
}

.global-loader {
  position: fixed;
  z-index: 250;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  background: rgba(9, 9, 20, .85);
  color: var(--muted);
  font-size: 12px;
  backdrop-filter: blur(8px);
}

.loader {
  width: 30px;
  height: 30px;
  border: 3px solid rgba(167, 139, 250, .2);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin .8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes toast-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* RESPONSIF TABLET */
@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr .8fr;
    gap: 10px;
  }

  .hero-art {
    transform: scale(.85);
  }

  .video-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .admin-columns {
    grid-template-columns: 1fr;
  }
}

/* RESPONSIF HP */
@media (max-width: 640px) {
  .wrap {
    width: calc(100% - 32px);
  }

  .topbar {
    min-height: 65px;
    padding: 10px 16px;
  }

  .brand {
    gap: 8px;
    font-size: 16px;
  }

  .brand-mark {
    width: 33px;
    height: 33px;
  }

  .desktop-nav {
    display: none;
  }

  .top-actions {
    gap: 7px;
  }

  .icon-btn {
    width: 36px;
    min-height: 36px;
  }

  .admin-open {
    min-height: 36px;
    padding-inline: 10px;
    font-size: 10px;
  }

  .hero {
    grid-template-columns: 1fr;
    gap: 0;
    min-height: auto;
    padding-top: 65px;
    padding-bottom: 35px;
  }

  .hero h1 {
    margin-top: 19px;
    font-size: clamp(42px, 12vw, 60px);
    letter-spacing: -2.8px;
  }

  .hero-text {
    font-size: 13px;
  }

  .hero-actions {
    margin-top: 24px;
  }

  .hero-art {
    min-height: 310px;
    margin-top: 15px;
    transform: scale(.8);
  }

  .hero-stats {
    gap: 19px;
    margin-top: 32px;
  }

  .hero-stats > div > b {
    font-size: 21px;
  }

  .online-status {
    font-size: 11px !important;
  }

  .toolbar-section {
    padding-top: 48px;
    padding-bottom: 55px;
  }

  .section-heading {
    align-items: start;
  }

  .section-heading h2,
  .popular-strip h2 {
    font-size: 31px;
  }

  .view-label {
    padding: 7px 9px;
    font-size: 8px;
  }

  .toolbar {
    flex-direction: column;
  }

  .toolbar select {
    width: 100%;
  }

  .video-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .video-card {
    display: grid;
    grid-template-columns: 42% 1fr;
  }

  .video-card-thumb {
    height: 100%;
    min-height: 145px;
    aspect-ratio: auto;
  }

  .video-card-body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 12px;
  }

  .video-card-title {
    font-size: 14px;
  }

  .video-card-caption {
    font-size: 10px;
  }

  .popular-strip {
    align-items: start;
    flex-direction: column;
    margin-bottom: 50px;
    padding: 24px;
  }

  .footer {
    align-items: start;
    flex-direction: column;
    justify-content: center;
    gap: 12px;
    padding: 22px 16px;
  }

  .modal-backdrop {
    align-items: flex-start;
    padding: 12px;
  }

  .video-dialog,
  .login-dialog,
  .admin-dialog {
    max-height: calc(100vh - 24px);
    border-radius: 17px;
  }

  .video-detail-body {
    padding: 17px;
  }

  .detail-top h2 {
    font-size: 20px;
  }

  .admin-comment-entry {
    flex-direction: column;
  }

  .login-dialog {
    margin: auto 0;
    padding: 28px 20px;
  }

  .admin-dialog {
    padding: 18px 13px;
  }

  .admin-header h2 {
    font-size: 23px;
  }

  .admin-status {
    display: none;
  }

  .admin-tabs {
    gap: 4px;
  }

  .tab-btn {
    flex: 1;
    padding-inline: 7px;
    font-size: 10px;
  }

  .editor-panel,
  .manager-panel {
    padding: 13px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .stat-card {
    padding: 14px;
  }

  .stat-card b {
    font-size: 24px;
  }

  .category-form {
    flex-direction: column;
  }

  .category-form button {
    width: 100%;
  }
}

/* HP KECIL */
@media (max-width: 380px) {
  .hero h1 {
    font-size: 39px;
  }

  .hero-actions > * {
    width: 100%;
  }

  .hero-art {
    margin-inline: -25px;
    transform: scale(.7);
  }

  .video-card {
    grid-template-columns: 39% 1fr;
  }

  .video-card-thumb {
    min-height: 130px;
  }

  .video-card-title {
    font-size: 12px;
  }
}

/* AKSESIBILITAS */
button:focus-visible,
a:focus-visible,
input:focus-visible,
textarea:focus-visible,
select:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 3px;
}

::selection {
  background: rgba(167, 139, 250, .35);
  color: white;
}
