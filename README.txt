DNA Cyber portal: safety guides and business health check
=========================================================

Everything runs in the visitor's browser. No server, database or AWS is needed.

To put it online, upload this whole folder (keeping the vendor/ subfolder) to any web host,
for example a folder on the dnacyber.com.au hosting such as /guides/. Open index.html to check.

  index.html          the portal page
  guides.js           the 47 guide cards and their steps (set video:'file.mp4' when a reel is ready)
  hc_questions.js     the 27 health check questions, scores and fixes
  hc_app.js           the health check: scoring, results and PDF report
  healthcheck.css     health check styles
  vendor/jspdf...     PDF library, loaded only when someone downloads a report
  logo.png, poster.jpg, reel01.mp4

Privacy: the business name and answers stay in the visitor's browser. They are not sent
anywhere, not saved, and are cleared when the page is closed.

Links: open the health check directly with  yourpage.html#health-check
       open any guide directly with         yourpage.html#invoice-fraud  (any guide id)

When the page runs on a dnacyber.com.au address, guide links inside the PDF point to that page.
