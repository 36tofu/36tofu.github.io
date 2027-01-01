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
  { file: "DSCF0553.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "E3600293.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "E3600303.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "E3601449.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "E3601485.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "E3606729.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "E3607320.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "E3607329.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "E3608981.jpg", gallery: "automotive", title: "", tags: [] },
  { file: "E3601855.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3601867.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3602013.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3604479.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3607397.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3607911.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3608126.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3608139.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3608164.jpg", gallery: "travel", title: "", tags: [] },
  { file: "E3608306.jpg", gallery: "travel", title: "", tags: [] },
  { file: "2IS04611.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "AT3I5414.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "DSC01933.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "DSC03651.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "DSC03812.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "E3600920.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "E3601358.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "E3601730.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "E3602626.jpg", gallery: "wedding", title: "", tags: [] },
  { file: "E3604227.jpg", gallery: "wedding", title: "", tags: [] },
  // new photos are added above this line
];
