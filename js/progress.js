// How far this visitor has read, shared by every page. It stays in their own browser.
// null: they haven't said yet. 0: still on their first book. 1 to 16: the last book they finished.
const Progress = {
  KEY: 'talons-united-read', LAST: 16,
  get() {
    try { const n = JSON.parse(localStorage.getItem(this.KEY)); return Number.isInteger(n) && n >= 0 && n <= this.LAST ? n : this.memory; } catch { return this.memory; }
  },
  set(n) { this.memory = n; try { localStorage.setItem(this.KEY, JSON.stringify(n)); } catch { /* private window: remember until the page closes */ } },
  memory: null,
};
