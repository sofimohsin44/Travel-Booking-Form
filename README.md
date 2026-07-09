# Travel Booking Form

This is an improved static travel booking form suitable for publishing on GitHub Pages or including in your portfolio.

Features:
- Responsive layout and improved accessibility
- Client-side validation for required fields and date logic
- Saves a draft in `localStorage` so users can come back
- Download form data as `booking.json` for manual processing

How to publish on GitHub Pages:
1. Create a new repository on GitHub and push this folder's contents to the `main` branch.
2. In the repository settings, go to "Pages" and select the `main` branch and `/ (root)` folder.
3. Save — your site will be available at `https://<your-username>.github.io/<repo-name>/` shortly.

Notes:
- This is a static form; it does not submit data to a server. To collect submissions live, connect it to a backend or a service like Formspree, Netlify Forms, or GitHub Actions that forwards the payload.
- The `Download JSON` button exports the current form values for manual import or testing.
