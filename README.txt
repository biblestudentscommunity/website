BIBLE STUDENTS COMMUNITY — 21-LANGUAGE WEBSITE

DEFAULT PAGE
- index.html is the English home page.

SEPARATE LANGUAGE PAGES
- Arabic: ar/index.html
- Bulgarian: bg/index.html
- Croatian: hr/index.html
- English: index.html
- French: fr/index.html
- German: de/index.html
- Hindi: hi/index.html
- Hungarian: hu/index.html
- Italian: it/index.html
- Kannada: kn/index.html
- Korean: ko/index.html
- Lithuanian: lt/index.html
- Malayalam: ml/index.html
- Polish: pl/index.html
- Portuguese: pt/index.html
- Romanian: ro/index.html
- Russian: ru/index.html
- Spanish: es/index.html
- Tamil: ta/index.html
- Telugu: te/index.html
- Ukrainian: uk/index.html

LANGUAGE BEHAVIOUR
- The English home page is the default.
- On first visit, a language dialog appears with English selected.
- Visitors can choose any of the 21 languages, continue in English, or close the dialog.
- A language selector remains in the header on every page.
- The visitor's language preference is remembered in local storage.
- Every language is a separate static HTML page; JavaScript is not responsible for translating the body copy.

VIDEO BEHAVIOUR
- English and all non-Tamil language pages use the common English video: pETYE1Tv77M.
- The Tamil page uses the Tamil video: s4yckg6ec38.
- The player is loaded only when the viewer scrolls near the video section.
- Playback is attempted automatically when the player is sufficiently visible.
- Initial YouTube player volume is set to 60%.
- Native YouTube player controls remain enabled, including volume, captions/settings when available, and fullscreen.
- The video pauses when the viewer scrolls away and can resume on return, unless the viewer manually paused it.
- Browsers may block autoplay with sound. When that happens, the player falls back to muted autoplay and displays a small language-specific "Enable sound · 60%" button. The viewer can also use YouTube's own controls.
- The website cannot override the browser's autoplay policy or the viewer's device/system volume setting.

CUSTOMIZE
- The video IDs and language-specific selection are configured at the top of script.js in YOUTUBE_VIDEO_IDS.
- The donation card uses the PayPal Hosted Button supplied by the site owner. The SDK client ID and hosted button ID are configured at the top of script.js; the hosted button is rendered automatically on all 21 language pages. Do not add another copy of the PayPal SDK script to the HTML.

ASSETS
- Supplied Nithra screenshots and logos are in assets/.
- The screenshots are displayed as supplied and are not edited.

IMPORTANT CONTENT NOTES
- The app's exact option names Christianity and Bible Student are retained in English to help users match the fields.
- Russell's marriage reference is described as Study XII in The New Creation, Volume VI of Studies in the Scriptures; it is a written study, not a sermon quotation.
- The website is an independent community information page, not an official Nithra Matrimony website. It does not collect profiles or payment details. Voluntary donations, if made, are processed by PayPal; Nithra registration and subscription payments must use the official Nithra app.
- The translations are carefully drafted for clear, respectful written use. For publication, have a fluent speaker familiar with Bible Students terminology review theological wording, especially ecclesia/congregation terms.

HOSTING
- Upload the complete folder without changing its structure.
- The language pages must remain in their language-code folders, with the shared styles.css, script.js and assets/ directory at the root.
- Serve the site from an HTTPS web host for reliable YouTube embedding and browser media features. Opening the HTML directly as file:// may restrict some browser functionality.


LATEST UPDATE
- Donation-purpose text is included directly in every language page's HTML, separately from PayPal's hosted checkout metadata.
- The donation explanation uses the full available card width and reflows on mobile screens.
- The language chooser opens on a new tab/session, with English selected by default. Closing it continues in English.
- The chooser does not reopen while the visitor navigates between language pages in the same tab.
- Language names in the selectors use a normal hyphen separator.
- The PayPal Hosted Button remains embedded using the supplied client ID and Hosted Button ID. Test the live checkout after deploying to HTTPS.


COMMUNITY COORDINATION SECTION
- Every language page includes a prominent explanation of the relationship with Nithra Matrimony.
- Nithra Matrimony is identified as the provider and operator of the matrimonial app and service.
- Bible Students Community's role is described as community guidance, suggestions, coordination and follow-up that helped secure the dedicated “Bible Student” category.
- Future improvement requests can be sent to biblestudentscommunity@gmail.com.
- The page explains the community's longer-term hope to develop an independent matrimonial service for Bible Students.
- The community section does not mention donations. Donation information remains confined to the separate donation card.
- The donation-purpose wording has been updated to describe community information, guidance, coordination and the long-term future service goal, rather than implying that the current Nithra service is operated by Bible Students Community.
- The footer disclaimer now clearly distinguishes the community information site from Nithra's app and service without incorrectly denying the coordination described above.

READABILITY UPDATE
------------------
The shared stylesheet now uses larger, more readable text sizes across all 21
language pages. Paragraphs, registration instructions, coordination information,
donation details, contact information, captions, navigation and footer text have
been increased. Mobile typography and line spacing have also been improved while
preserving the existing visual design and responsive layout.

RESPONSIVE LAYOUT UPDATE
------------------------
This edition includes a responsive layout pass across all 21 language pages.
Long translated headings are constrained to their own columns, multi-column
sections collapse earlier on tablets, mobile navigation and image galleries
adapt to narrow screens, and donation/payment embeds are constrained to the
available card width. The content and language-specific pages are unchanged.

GOOGLE TAG MANAGER
------------------
Google Tag Manager container GTM-WXSTRJF2 is installed in the <head> of all 21 published language pages.
The provided Google tag/dataLayer initialization is included once per page.
