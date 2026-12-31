/**
 * Service worker — Stellar Project.
 *
 * Stratégie :
 *  - navigations : réseau d'abord, cache en secours (contenu toujours à jour)
 *  - /_astro/ : cache d'abord (noms avec empreinte)
 *  - /assets/ : cache servi, puis rafraîchi en arrière-plan
 *  - reste : réseau d'abord, cache en secours
 */

const CACHE = "stellar-v4";

const PRECACHE = [
  "/",
  "/telechargement/",
  "/tutoriel/",
  "/actualites/",
  "/apropos/",
  "/faq/",
  "/wiki/",
  "/jeux/",
  "/mentions-legales/",
  "/plan-du-site/",
  "/manifest.json",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // Chaque entrée est ajoutée indépendamment : une entrée absente
      // ne doit pas faire échouer l'installation entière.
      Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => {})))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

/** Mémorise une réponse pour la servir hors ligne. */
function putInCache(request, response) {
  if (response && response.status === 200 && response.type === "basic") {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(request, copy));
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Pages : réseau d'abord, puis cache, puis accueil en dernier recours.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => putInCache(request, response))
        .catch(
          () =>
            caches.match(request).then((cached) => cached || caches.match("/"))
        )
    );
    return;
  }

  // Fichiers avec empreinte dans le nom : cache d'abord.
  if (url.pathname.startsWith("/_astro/")) {
    event.respondWith(
      caches.match(request).then(
        (cached) => cached || fetch(request).then((response) => putInCache(request, response))
      )
    );
    return;
  }

  // Images et vidéos au nom fixe : on sert le cache et on le rafraîchit.
  if (url.pathname.startsWith("/assets/")) {
    const fresh = fetch(request).then((response) => putInCache(request, response));
    event.waitUntil(fresh.catch(() => {}));
    event.respondWith(caches.match(request).then((cached) => cached || fresh));
    return;
  }

  // Reste (polices, rss, etc.) : réseau d'abord, cache en secours.
  event.respondWith(
    fetch(request)
      .then((response) => putInCache(request, response))
      .catch(() => caches.match(request))
  );
});
