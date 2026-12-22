# Cloudflare 301 Redirect Configuration (`faizanmanshad.com`)

Because this repository deploys static output to **GitHub Pages** (`.github/workflows/deploy.yml`) behind **Cloudflare** (`Server: cloudflare`), GitHub Pages does not process `_redirects` or `.htaccess` files for HTTP 301 responses. Permanent **301** redirects must be configured at the Cloudflare edge.

## Option A — Cloudflare Redirect Rules (Works on Cloudflare Free Plan, 10-rule quota)

Create the following rules under **Cloudflare Dashboard → `faizanmanshad.com` → Rules → Redirect Rules** (ordered top to bottom, all `301`):

1. **`index.html` → Canonical `/` or `/<path>/`**
   - **When**: `(http.request.uri.path eq "/index.html") or (ends_with(http.request.uri.path, "/index.html"))`
   - **Type**: Dynamic
   - **Expression**: `wildcard_replace(http.request.uri.path, "/*/index.html", "https://faizanmanshad.com/${1}/")` (or separate Static 301 for `/index.html` → `https://faizanmanshad.com/`)
   - Note: For root `/index.html`, use a Static rule: When `http.request.uri.path eq "/index.html"` → Static `301` → `https://faizanmanshad.com/`

2. **`/education/` → `/academic/#education`**
   - **When**: `http.request.uri.path in {"/education" "/education/"}`
   - **Type**: Static `301` → `https://faizanmanshad.com/academic/#education`

3. **`/journey/` → `/about/#community-journey`**
   - **When**: `http.request.uri.path in {"/journey" "/journey/"}`
   - **Type**: Static `301` → `https://faizanmanshad.com/about/#community-journey`

4. **`/development/` → `/academic/#certifications`**
   - **When**: `http.request.uri.path in {"/development" "/development/"}`
   - **Type**: Static `301` → `https://faizanmanshad.com/academic/#certifications`

5. **`/development/*` Certifications → `/certifications/*`**
   - **When**:
     `http.request.uri.path in {"/development/ai-fluency-framework-foundations" "/development/ai-fluency-framework-foundations/" "/development/autocad-2023-masterclass" "/development/autocad-2023-masterclass/" "/development/bim-graphic-presentation-design" "/development/bim-graphic-presentation-design/" "/development/excel-essential-training-microsoft-365" "/development/excel-essential-training-microsoft-365/" "/development/learning-revit-2023" "/development/learning-revit-2023/" "/development/master-structural-design-of-buildings" "/development/master-structural-design-of-buildings/" "/development/revit-for-beginners-architecture-structure-mep" "/development/revit-for-beginners-architecture-structure-mep/" "/development/understanding-augmented-and-virtual-reality" "/development/understanding-augmented-and-virtual-reality/"}`
   - **Type**: Dynamic `301`
   - **Expression** (with trailing slash): `concat("https://faizanmanshad.com/certifications/", substring(http.request.uri.path, 13))`
     *(If matching without trailing slash, ensure trailing `/` is appended or normalize `/development/<slug>` → `/certifications/<slug>/`.)*

6. **`/development/*` Training → `/training/*`**
   - **When**:
     `http.request.uri.path in {"/development/cpd-applications-of-gis-remote-sensing" "/development/cpd-applications-of-gis-remote-sensing/" "/development/cpd-contemporary-strategies-heritage-restoration" "/development/cpd-contemporary-strategies-heritage-restoration/" "/development/cpd-finite-element-method" "/development/cpd-finite-element-method/" "/development/cpd-integrating-technologies-civil-engineering" "/development/cpd-integrating-technologies-civil-engineering/" "/development/cpd-machine-learning-civil-engineering" "/development/cpd-machine-learning-civil-engineering/" "/development/cpd-non-destructive-test-concrete-bridge" "/development/cpd-non-destructive-test-concrete-bridge/" "/development/cpd-rut-depth-asphalt-mixtures" "/development/cpd-rut-depth-asphalt-mixtures/" "/development/cpd-sustainable-urban-planning-design" "/development/cpd-sustainable-urban-planning-design/" "/development/cpd-variation-orders-fidic-contract" "/development/cpd-variation-orders-fidic-contract/" "/development/webinar-ai-ml-civil-engineering" "/development/webinar-ai-ml-civil-engineering/" "/development/workshop-introduction-to-r" "/development/workshop-introduction-to-r/"}`
   - **Type**: Dynamic `301`
   - **Expression**: `concat("https://faizanmanshad.com/training/", substring(http.request.uri.path, 13))`

7. **`/journey/*` Extracurriculars → `/extracurriculars/*`**
   - **When**:
     `http.request.uri.path in {"/journey/100m-relay-race" "/journey/100m-relay-race/" "/journey/aspire-certificate" "/journey/aspire-certificate/" "/journey/best-bowler" "/journey/best-bowler/" "/journey/civil-mania-uow" "/journey/civil-mania-uow/" "/journey/civil-nexus-uow" "/journey/civil-nexus-uow/" "/journey/cricket-participation" "/journey/cricket-participation/" "/journey/football-participation" "/journey/football-participation/" "/journey/giki-ice-certificate" "/journey/giki-ice-certificate/" "/journey/lgs-panel-discussion" "/journey/lgs-panel-discussion/" "/journey/omlascertificate" "/journey/omlascertificate/" "/journey/wed-2025" "/journey/wed-2025/" "/journey/wed-2026" "/journey/wed-2026/"}`
   - **Type**: Dynamic `301`
   - **Expression**: `concat("https://faizanmanshad.com/extracurriculars/", substring(http.request.uri.path, 9))`

8. **`/journey/*` Volunteering → `/volunteering/*`**
   - **When**:
     `http.request.uri.path in {"/journey/academic-resource-database" "/journey/academic-resource-database/" "/journey/al-ummat-sweet-home" "/journey/al-ummat-sweet-home/" "/journey/alkhidmat-volunteer" "/journey/alkhidmat-volunteer/"}`
   - **Type**: Dynamic `301`
   - **Expression**: `concat("https://faizanmanshad.com/volunteering/", substring(http.request.uri.path, 9))`

9. **`/journey/` Conferences (`uw-pofs-joint-conference` & `cacio-conference`) → `/conferences/uw-pofs-joint-conference/`**
   - **When**:
     `http.request.uri.path in {"/journey/uw-pofs-joint-conference" "/journey/uw-pofs-joint-conference/" "/journey/cacio-conference" "/journey/cacio-conference/"}`
   - **Type**: Static `301` → `https://faizanmanshad.com/conferences/uw-pofs-joint-conference/`

10. **`/journey/3rd-position-8th-class/` → `/recognition/3rd-position-8th-class/`**
    - **When**: `http.request.uri.path in {"/journey/3rd-position-8th-class" "/journey/3rd-position-8th-class/"}`
    - **Type**: Static `301` → `https://faizanmanshad.com/recognition/3rd-position-8th-class/`

> **Tip for non-trailing-slash paths on Rules 5–8**: If you include non-trailing-slash entries in the `in {...}` lists above, ensure the target appends `/` when missing (or split into with-slash and without-slash rules, or normalize via Cloudflare Bulk Redirects / Snippet).

## Option B — Cloudflare Bulk Redirects CSV (Requires Paid/Expanded Bulk Redirect Quota, >20 URLs)

Import `docs/cloudflare-bulk-redirects.csv` under **Account Home → Bulk Redirects → Create Bulk Redirect List**.
It contains all **41** exact 1-to-1 permanent 301 mappings.

## Additional Cloudflare Dashboard Checks

- **Email Address Obfuscation**: Disable under **Scrape Shield → Email Address Obfuscation** if you want to prevent `/cdn-cgi/l/email-protection` links from appearing to crawlers.
- **Always Use HTTPS & `www` → apex (`faizanmanshad.com`)**: Already active (verified returning HTTP 301).
- **Security Headers (`public/_headers`)**: GitHub Pages ignores `public/_headers`; if CSP / `X-Frame-Options` headers are desired on HTML responses, configure them in **Cloudflare Rules → Transform Rules → Modify Response Header**.
