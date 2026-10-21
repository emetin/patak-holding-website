# Content sources and publication notes

## User-supplied project imagery · October 21, 2026

Latest cover revision: primary imagery uses exterior views. Baran retains its wide aerial cover and now uses a second broad exterior view in the large project-story area; facade details remain in its gallery. Denizli uses the existing exterior photograph for its cover, large story image and related article covers. Its gallery combines that exterior with all 11 newly supplied interiors. Connected homepage/about image references follow the exterior selection. `scripts/revise-project-covers.mts` applies this focused, backed-up local revision.

The user supplied `Baran Townhouse-1-001/Baran Townhouse` and `Denizli Ofis Yeni Görseller/Yeni Ofis Çekimler` from their Desktop and authorized replacement of the old visuals. `scripts/refresh-project-images.mts` prepares WebP assets in `public/projects/updated-2026`, imports 19 selected images into Media, and backs up affected CMS records before updating image references. The two source directories can be passed as positional arguments. Existing media files remain available for rollback.

Baran uses the supplied slider image as its cover, four completed exterior/detail views in its project gallery, and a facade detail in its project story. Construction-progress imagery is labeled as an archive; planning/consultation images are labeled as illustrations. Existing labeled interior design renders remain because the supplied Baran set contains no replacement residence interiors. The supplied logo and promotional graphic were not substituted for architectural photographs.

Denizli uses all 11 supplied interior images in its gallery, the reception as its cover, and the boardroom in its story. The old Denizli image is replaced in connected page imagery, project cards, homepage slides and related article covers/SEO images. No old Denizli interior is retained in the active gallery. Homepage leasing steps and business-area cards now have editable image and caption fields. Source filenames remain recorded in the import script; generated filenames, alt text and captions are English.

## Little River addition · October 21, 2026

### Current draft visuals · Project renderings

The user explicitly approved using Swerdlow's official Little River project renderings in the unpublished local draft after reviewing the permission concern. `scripts/add-little-river-renderings.mts` replaces the earlier archival selections on the Little River page and homepage/about teasers, backs up affected page data, and imports the images as `render` media. No live deployment was performed. Publication rights still require confirmation before public release. Visible captions identify the proposed development, architectural renderings, Swerdlow source and design team; these images do not depict completed Patak properties. The earlier `add-little-river-images.mts` script is superseded and should not be rerun for the current visual selection.

Source page: https://www.swerdlow.com/all-projects/little-river . Images: `1st.jpg` (district overview), `2.jpg` (closer view of proposed buildings and transit corridor). Local optimized copies are under `public/projects/little-river/proposal-*.webp` and imported into Media.

### Openly licensed neighborhood photography

Two archival photographs were added to Media and connected to the Little River sections using `scripts/add-little-river-images.mts`. The business-district photo also appears in the homepage/about teasers. Both are CC BY-SA 3.0, with visible author, source, date and license links. WebP resizing is disclosed; adaptations of these images remain under CC BY-SA 3.0. These are historical neighborhood views, not current construction photography or the proposed station.

- Marc Averette, February 16, 2011: https://commons.wikimedia.org/wiki/File:Little_River_Business_District.JPG
- Sebastian Carlosena, December 25, 2013: https://commons.wikimedia.org/wiki/File:Little_River,_Miami,_FL,_USA_-_panoramio.jpg
- License: https://creativecommons.org/licenses/by-sa/3.0/

Swerdlow renders were not copied: reuse permission was not established, and the media-assets endpoint returned unauthorized. Replace archival photos through the CMS when current cleared photography is supplied; update captions and attribution alongside the selected image.

The `/little-river` page and homepage/about-page links provide neighborhood context. SG Holdings' redevelopment is separate from Patak's portfolio. Swerdlow's official project page describes the proposed Tri-Rail station; its April 2025 press archive reports County approval and an approximately $3 billion proposal. The September 2024 Florida YIMBY article is historical background. Conflicting unit counts, station opening dates and claims of guaranteed appreciation are omitted. Patak acquisition dates, individual property proximity and Ramazan Patak's early-investment story await business confirmation. No third-party renders have been reused.

Sources: https://www.swerdlow.com/all-projects/little-river ; https://www.swerdlow.com/news?offset=1743788279878 ; https://floridayimby.com/2024/09/developer-moves-forward-with-plans-for-7500-unit-mixed-use-development-and-new-tri-rail-station-in-miamis-little-river-district.html

Run `node --import=tsx/esm scripts/add-little-river.mts` against the intended database after deploying the schema. The additive script backs up affected pages in `.local`, preserves existing content and adds editable Little River sections only where absent. The new page uses the existing designed layout and sitemap handling. Edit its narrative and sources under Pages; homepage and about-page teasers are also editable there.

Original review: October 14, 2026. Content was rewritten from the official English website without inventing revenue, investment values, awards, certifications, availability or completion dates.

| Source | Information used |
| --- | --- |
| https://www.patakholding.com/ | Textiles, property and international business focus |
| https://www.patakholding.com/who-we-are | Ramazan Patak, Ceyhan, move to Miami in 2008, Globaltex founded in 2013 |
| https://www.patakholding.com/our-companies | Globaltex Fine Linens, Patak Textile and official company links |
| https://www.patakholding.com/completed-projects | Miami, Houston and Denizli warehouse, showroom and office projects |
| https://www.patakholding.com/under-construction-projects | Baran Townhouses and Lavender Dome Hotel concept |
| https://www.patakholding.com/baran-townhouses | Five homes; three bedrooms, two bathrooms and two parking spaces per home |
| https://www.patakholding.com/contactus | +1 (305) 751 2343; 7110 NE 4th Ct, Miami, FL 33138 |

## Business confirmation takes precedence

The user confirmed that Baran Townhouses and Denizli Office & Showroom are completed, Baran leasing inquiries will be handled through this website, and Lavender Dome Hotel is a concept/prototype. These confirmations override outdated status labels on the source website. No hotel opening or booking availability is promised. Residence availability, prices, lease terms and exact unit codes require business confirmation. Inquiries do not reserve homes. Awards from the source were not reused.

Construction, real estate and leasing are primary. Textile companies provide secondary group context. The website, CMS interface and project documentation use English; proper company and place names are retained.

## Current content ownership

Pages contains the designed page hero and section content. Projects contains project information, covers, galleries and homepage slides. Residences contains verified unit data. Company settings contains shared contact information and the common contact section. Header and Footer are the complete navigation sources; an empty list stays empty. Connected form wording comes from Forms. See ADMIN-GUIDE.md for editing steps.

Supported pages: /, /who-we-are, /about-us, /our-companies, /our-projects, /completed-projects, /under-construction-projects, /baran-townhouses and /contactus. The homepage CMS slug is home. Project details use /projects/miami-warehouse-showroom, /projects/houston-warehouse-showroom, /projects/denizli-office-showroom and /projects/lavender-dome-hotel. Baran retains /baran-townhouses. The legacy future-project URL remains for compatibility; its visible wording describes concepts and future projects.

Official logo and project assets were optimized into WebP under public/projects and imported into Media. Baran BT_1, BT_2 and BT_3 show completed exteriors; interior images originally named 5.jpg and 6.jpg are design renders, not completion photography. Future project photos supplied by the user should replace assets through the CMS.

## Design reference and publication

The user selected https://github.com/StanimirKosev/business-cms and https://www.technostroy.bg/ as visual references: large photography, transparent navigation, strong typography and project exploration. The current implementation uses its own components on Payload. Reference-company logos, photography and business data were not copied.

Changes are local. No production domain was changed. Deployment requirements are in DEPLOYMENT.md and LOCAL-SETUP.md.
