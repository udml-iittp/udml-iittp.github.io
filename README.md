# udml-iittp.github.io
Website for the Urban Dynamics and Mobility Research Lab at the Department of Humanities and Social Sciences, Indian Institute of Technology Tirupati (IIT-TP), India

## Updating People

Edit `members.json` in the repository root. Preview with `python _preview.py` and open http://localhost:8242/members.html so the browser can load JSON.

- Copy a similar object in the members array, separate objects with commas and choose a unique, permanent lowercase id. Set name and categories. The category supplies the designation. Optional fields can be omitted. Doctoral profiles follow file order.
- Add a photo to portraits and set "photo" to its exact path, e.g. "portraits/rinsha.jpg". Keep the original. Without a photo the directory uses a silhouette. List gallery image paths in "gallery". The first available image is her portrait unless photo is set.
- Set "research" to a short description. For doctoral researchers, use "keywords" on the card and "phdTitle" for the full title inside the profile. Use "bio" for longer text and "links" for label-to-URL pairs. Set "project" to a key in projects. An optional "url" on a project links its title.
- For a graduating MPP student change "categories" from ["masters"] to ["alumni"] and set "graduation" to the numeric year. The 2026 years are provisional. Cohort headings and alphabetical order update automatically. For dual membership use ["staff", "alumni"] on one record, as for Radhika.
- Other categories are faculty, doctoral, interns and lifetime. Section names and roles are defined in members.js.

GitHub Pages uses Jekyll to version styles, directory scripts, data and portraits with each build revision. Keep the front matter at the top of each HTML page. Restart the preview after editing HTML.
