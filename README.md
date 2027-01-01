# Vansh Sharma — Portfolio Website

A lightweight, responsive static portfolio built only from the supplied résumé. It uses plain HTML, CSS, and JavaScript; no installation or build step is required.

## Files

- `index.html` — all content and links
- `style.css` — theme, layout, and responsive styles
- `script.js` — mobile navigation, active links, and subtle reveals
- `assets/resume.pdf` — downloadable résumé

## Preview

Open `index.html`, or run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Update guide

Search `index.html` for comments beginning with `EDIT:`.

- Update the marked name, role, contact information, LinkedIn URL, projects, live links, and résumé.
- No GitHub URL appeared in the résumé, so none was invented. Add one only when the correct URL is available.
- No portfolio/profile image was supplied. Add verified images to `assets/`, then reference them from `index.html` with descriptive alt text.
- Replace `assets/resume.pdf` with a new PDF using the same filename.
- Change the variables at the top of `style.css` to update the theme consistently.

## Deploy

### GitHub Pages
Upload all files and `assets` to a repository root. Open **Settings → Pages**, choose **Deploy from a branch**, select the main branch and `/ (root)`, then save.

### Netlify
Drag the complete folder into **Add new site → Deploy manually**. No build command is needed.

### Vercel
Import the repository, select **Other** if asked for a framework, leave the build command empty, and use `.` as the output directory.

### InfinityFree
Upload the contents of this folder into `htdocs`. Confirm `index.html`, the CSS/JS files, and `assets/resume.pdf` are present.

## Verification checklist

- Test navigation, mobile menu, email, phone, LinkedIn, live project, and résumé links.
- Check desktop, tablet, and mobile widths.
- Confirm the current résumé wording before adding any future claims.
- No unsupported GitHub URL, certification, skill, project, achievement, or statistic has been added.

## Completed checks and limits

- Tested both the standalone site and the project preview at widths of 1280, 768, 390, and 320 pixels.
- All nine sections, local links, navigation anchors, mobile menu, active navigation, and actual resume PDF downloads passed. No page errors or horizontal overflow were observed.
- The static site remains readable with JavaScript disabled. Reduced-motion preferences disable reveal animation.
- Inspected both pages of the PDF converted from your uploaded Word document. All content is retained; the original document flows onto a short second page.
- Reviewed the copy against the resume. The 40% improvement remains explicitly estimated. No certifications, GitHub URL, project screenshots, or extra credentials were invented.
- The supplied project and LinkedIn URLs were retained exactly. The inventory project currently redirects to an InfinityFree DNS/domain-not-found page, so its hosting must be restored before an interview. LinkedIn opens its sign-in page; the profile content could not be verified without signing in.
- Email and phone links launch your configured mail/phone application; no message is sent by the site.

The downloadable package is pure HTML/CSS/JavaScript. It does not depend on the preview platform or any framework.
