/*
 * Site-wide settings: your name and the galleries shown in the menu and on the home page.
 *
 * To add a gallery:
 *   1. add it below (id = the page's file name without .html)
 *   2. copy travel.html to <id>.html and change data-page="travel" to data-page="<id>"
 *   3. put its photos in originals/<id>/ and run: python tools/build_photos.py
 */
window.SITE = {
  name: "Christopher Chen",
  tagline: "Photography",
  galleries: [
    { id: "automotive", title: "Automotive" },
    { id: "travel",     title: "Travel" },
    { id: "wedding",    title: "Wedding" },
  ],
};
