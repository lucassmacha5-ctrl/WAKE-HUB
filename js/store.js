/* ============================================================
   WakeHub — Almacenamiento local (localStorage)
   Todo se guarda en el navegador del usuario. Sin backend.
   Centraliza reseñas, favoritos, sesiones y reservas para que
   todas las páginas usen las mismas claves.
   ============================================================ */
(function () {
  var W = (window.WAKEHUB = window.WAKEHUB || {});

  const KEYS = {
    reviews: 'wakehub_reviews',        // { [parkId]: [{name, rating, text, date}] }
    favParks: 'wakehub_fav_parks',     // [parkId]
    favItems: 'wakehub_fav_items',     // [itemId]
    sessions: 'wakehub_sessions',      // [{id, park, date, level, cupo, host, note, joined:[names]}]
    reservas: 'wakehub_reservas',      // [{id, parkId, parkName, pase, paseName, price, date, name, created}]
    market: 'wakehub_marketplace_items'
  };

  function read(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { return false; }
  }

  const store = {
    KEYS, read, write,

    // ---------- Reseñas ----------
    getReviews(parkId) { const all = read(KEYS.reviews, {}); return all[parkId] || []; },
    addReview(parkId, review) {
      const all = read(KEYS.reviews, {});
      (all[parkId] = all[parkId] || []).unshift(Object.assign({ date: Date.now() }, review));
      write(KEYS.reviews, all);
    },
    ratingStats(parkId) {
      const rv = this.getReviews(parkId);
      if (!rv.length) return { avg: 0, count: 0 };
      const sum = rv.reduce((a, r) => a + Number(r.rating), 0);
      return { avg: Math.round((sum / rv.length) * 10) / 10, count: rv.length };
    },

    // ---------- Favoritos ----------
    _toggle(key, id) {
      const list = read(key, []);
      const i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1); else list.push(id);
      write(key, list);
      return i < 0; // true si quedó marcado como favorito
    },
    toggleFavPark(id) { return this._toggle(KEYS.favParks, Number(id)); },
    isFavPark(id) { return read(KEYS.favParks, []).includes(Number(id)); },
    toggleFavItem(id) { return this._toggle(KEYS.favItems, Number(id)); },
    isFavItem(id) { return read(KEYS.favItems, []).includes(Number(id)); },

    // ---------- Sesiones (Wakebros) ----------
    getSessions() { return read(KEYS.sessions, []); },
    addSession(s) {
      const list = read(KEYS.sessions, []);
      list.unshift(Object.assign({ id: Date.now(), joined: [] }, s));
      write(KEYS.sessions, list);
    },
    joinSession(id, name) {
      const list = read(KEYS.sessions, []);
      const s = list.find(x => x.id === id);
      if (s && !s.joined.includes(name)) { s.joined.push(name); write(KEYS.sessions, list); }
    },
    removeSession(id) {
      write(KEYS.sessions, read(KEYS.sessions, []).filter(s => s.id !== id));
    },

    // ---------- Reservas (Pases) ----------
    getReservas() { return read(KEYS.reservas, []); },
    addReserva(r) {
      const list = read(KEYS.reservas, []);
      list.unshift(Object.assign({ id: Date.now(), created: Date.now() }, r));
      write(KEYS.reservas, list);
    },
    removeReserva(id) {
      write(KEYS.reservas, read(KEYS.reservas, []).filter(r => r.id !== id));
    }
  };

  W.store = store;
})();
