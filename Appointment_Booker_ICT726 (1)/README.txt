APPOINTMENT BOOKER | ICT726 Assessment 3

RUN THE SITE
1. Unzip the folder. Open index.html in your browser to see the site.
2. For consistent browser storage and video captions, use VS Code Live Server,
   or open Terminal in the folder and run: python3 -m http.server 8000
   Then visit http://localhost:8000 in your browser.
3. No database, PHP, external library or internet is required.

TEST THE DEMO
- Search for Cardiologist on 12 January 2027.
- Choose a time, click Book, then confirm.
- Visit Appointments to see the new booking; cancel it to move it to History.
- Try an unknown doctor, booking without a time, or a date before a doctor's
  availability. The site should show appropriate feedback.
- Reset all demo appointments under About us > Privacy and accessibility.
- Check mobile widths, keyboard-only navigation, zoom and video captions.

DESIGN AND SCOPE
The demonstration calendar is fixed at 12 December 2026 to match the wireframes.
The default search is 12 January 2027, when all three doctors are available.
Calendar labels, doctor specialities and inconsistent sample times were
standardised. Doctor names, credentials and appointments are fictional.
The logo and portraits are original illustrative SVG assets. The booking guide
is a locally generated silent MP4 with a poster, captions and text equivalent.
This is a client-side educational prototype; it does not transmit information,
collect patient details, authenticate users or access a real hospital calendar.
Only demo appointment data is stored locally in the browser; simultaneous tabs
and devices are not a real scheduling system. No live booking is possible.

ASSESSMENT CHECKLIST
Source: ICT726 Web Development T326 subject outline, pp. 12–14, Assessment 3.
- HTML, CSS, JavaScript: separate files, six linked pages.
- Layout: wireframe structure, shared navigation and footer.
- Rich media: SVG illustrations and a captioned video guide.
- Responsive design: mobile-first CSS, Grid, Flexbox and media queries.
- Accessibility: semantic landmarks, headings, visible focus, skip link,
  form labels, radio groups, status messages, captions and text alternative.
- Hosting: upload the project to an approved static host (e.g. GitHub Pages),
  then verify its public URL. This package has not been publicly hosted.
- Report: write the separate 1,500-word report covering purpose, wireframes,
  design choices, features, challenges/solutions, AI use, hosting and reflection.
- AI use: ChatGPT assisted in generating the initial website from the provided
  wireframes, including code, illustrations and demonstration media. Review,
  modify, test and explain the code yourself; record your actual customisations
  and AI use in the assessment report according to KOI requirements.
- The separate Moodle business specification was not available; check it for
  additional mandatory features before submitting.
