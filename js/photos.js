/*
 * Your photos. Within each gallery, photos appear in the order listed here.
 *
 * Add photos by putting them in originals/<gallery>/ (e.g. originals/travel/) and running:
 *     python tools/build_photos.py
 * New photos are added to the end of this list automatically; then you can:
 *   - reorder lines to change the order on the page
 *   - fill in title (shown in the full-screen view) and tags (filter buttons appear automatically)
 *   - delete a line to hide a photo
 *
 * Each entry:
 *   file     (required) file name in images/thumb and images/full, e.g. "sunset.jpg"
 *   gallery  (required) which page it's on: an id from js/site.js, e.g. "travel"
 *   title    (optional)
 *   tags     (optional) e.g. ["japan", "autumn"]
 *   cover    (optional) true = use as the gallery's photo on the home page
 *            (otherwise the gallery's first photo is used)
 */
window.PHOTOS = [
  { file: "DSCF0778.jpg", gallery: "travel", title: "", tags: [], cover: true },
  { file: "E3604709.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3605099.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3602291.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "E3604395.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "DSC01365.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "DSC01675.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "DSC05467.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "E3605732.jpg", gallery: "wedding", title: "", tags: [] },
  // new photos are added above this line
];
