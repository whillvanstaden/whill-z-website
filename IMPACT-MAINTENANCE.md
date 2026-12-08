# Impact maintenance — updated 8 December 2026

Local review draft only. Do not push or deploy without the user requesting publication.

All 48 supplied listings are imported in data/recovery-resources.json, in category counts 4, 5, 5, 15, 7, 7, 5. Each source field is transcribed; missing values are omitted. The actual review date records source transcription, not telephone verification. Six listings have telephone matches against official pages: RETO Benoni and Paarl (https://www.reto.org.za/), NA Johannesburg (https://na.org.za/jhb/contact-us/), Cocaine Anonymous (https://ca.org.za/casa/), SADAG (https://www.sadag.org/index), and AA National (https://aasouthafrica.org.za/meetings-list/). Remaining 42 entries await independent organisation-level review; schedules, fees, eligibility and availability remain unconfirmed throughout. No definite conflicting supplied number was established by these checks. NA Johannesburg WhatsApp is explicitly identified on its official page; no other mobile number is assumed to use WhatsApp.

Kaylin's corrected URL https://kaylinnelcounselling.co.za/ returns HTTP 200. Its public page matches the supplied registration reference, phone, email and Springs/online location. This checks the practice's published information, not the HPCSA register independently. The supplied contact details appear on the Mental Health page.

Directory schema: unique id, name, categoryId; optional location, phones/emails arrays, meetings, costEligibility, website, contactForm, notes, reviewedAt, reviewMethod, sourceUrl, verificationStatus, whatsapp and whatsappConfirmed. Location options are generated from supplied place names; omitted places display under Location not supplied. Search/category/location combine; clear resets all controls. Treatment format is not inferred for organisations where the source does not specify residential/outpatient care. No listing constitutes endorsement or partnership.

BackaBuddy stays hidden while data/impact-config.json has an empty backaBuddyCampaignUrl. Only final HTTPS BackaBuddy campaign paths are accepted; no placeholder/payment alternative exists.

Emergency sources remain separate: Western Cape Government https://www.westerncape.gov.za/health-wellness/know-who-you-can-call-emergency and SADAG https://www.sadag.org/ plus the local hotline lookup. Reviewed online 8 December 2026, not by telephone.

Homepage main/footer, artwork, original stylesheet and existing follow/music links are preserved. Unit checks cover 48 records, category counts, location/search/category combinations, safe links and campaign gating. Browser checks cover 1280px desktop and 390px mobile, combined Crossroads/Pretoria/private filter (one match), Online location (five matches), clear reset (48), and no document overflow. Test fixtures live outside the website.

Before publication, finish outstanding contact/schedule checks and report changes for review. No additional directory attachment is required. The BackaBuddy campaign can be supplied later while the button remains hidden.


## Expanded awareness page

Added eight exclusive, collapsed-by-default ARIA button panels in impact/recovery.html, controlled by impact/awareness.js. Directory markup is moved once into panel 7; data and directory logic are unchanged. Buttons 5/6 open that component. Emergency numbers remain outside the collapsible content. Native Enter/Space work; 180ms height/opacity transitions respect reduced-motion preferences and rapid toggles cancel previous animation safely. Personal disclaimer also added after the Mental Health introduction.

Educational source review: NIDA/SAMHSA cover treatability and relapse; AAP HealthyChildren, Partnership to End Addiction and the US government parent-conversation article support calm communication and professional assessment. NHS alcohol-poisoning guidance supports urgent care/recovery-position advice; UK alcohol guidance and NICE NG215 support medically guided withdrawal. This is a published-guidance review, not a clinical review of an individual's circumstances. Local age eligibility and treatment recommendations require an appropriately qualified professional. Broad warning signs are not diagnostic. No statistics were added.

Emergency 112/10177 matched Western Cape Government; SADAG substance abuse 0800 121 314 matched SADAG's official page. Existing verified crisis information is preserved. SANCA website returned HTTP500, SAMHSA HTTP403 and gov.za timed out; these are flagged for recheck, not called definitively invalid. Other source links passed, including AAP, NIDA PDF, NHS and UK alcohol guidance. The existing 42 pending directory verifications still apply. BackaBuddy remains hidden. Nothing deployed.

Browser checks: all eight buttons activated with Enter in sequence, one expanded at a time; Space closes; pointer close checked; rehabilitation link opens panel 7; location/search still return Crossroads Pretoria (one match). Layout checked at 1280 and 390 CSS pixels with no horizontal overflow; mobile buttons measured at least 72px tall. Shared directory data compared byte-for-byte (normalized line endings) with impact-directory-baseline-20261208. Original homepage preservation checks pass.
