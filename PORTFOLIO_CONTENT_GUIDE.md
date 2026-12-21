# Portfolio content guide

All text, links and lists on the site come from one file: **`src/data/portfolioData.ts`**.
Components never contain professional content. Most updates are a data change, plus
(optionally) a file dropped into `public/`.

## Rules that apply everywhere

- **Dates** are `"YYYY-MM"` strings, for example `"2022-09"`. Leave a date out if it is unknown.
- **Optional fields** (marked `?` in `src/types/portfolio.ts`) can be left out. The page then
  hides the matching element. Do not use `""`, `"TBD"` or placeholder text.
- **`published: false`** keeps an entry in the file but hides it on the site. Use it for anything
  you have not confirmed. Remove the line (or set `true`) to publish.
- **Calculated values.** `{{experienceYears}}` and `{{organisationCount}}` inside any text are
  replaced with values calculated from your dates, so "7+ years" updates itself.
- **Assets are found by file name.** After adding a file to `public/`, restart `npm run dev`
  (or rebuild) so it is picked up.
- The TypeScript compiler checks the file. Run `npm run typecheck` after editing.

Never add: client names, internal ticket IDs, private repository links, real medical records,
API keys or passwords.

---

## 1. Update personal details

Edit `personalInformation`:

```ts
personalInformation: {
  fullName: "Naveen Udayakumar",
  designation: "Senior Software Development Engineer",
  organisation: "Accenture in India",
  location: "Chennai, Tamil Nadu, India",
  email: "you@example.com",     // optional: remove the line to hide it everywhere
  phone: "+91 0000000000",      // optional
  careerStart: "2019-03",       // drives "years of experience"
  currentEmployerStart: "2022-09",
  photo: { file: "Naveen_uday.webp", alt: "Portrait of Naveen Udayakumar" },
},
```

To change the photo, put the new image in `/Assets` (WebP, about 768 px wide) and change `photo.file`.
Hero text is in `professionalSummary`; the "Who am I" story is in `whoAmI`.

## 2. Update your current designation

Change `personalInformation.designation` (shown in the hero, SEO and structured data) and the
`designation` of the current entry in `experience`. Update `seoMetadata.title` if the title
should change too.

## 3. Add a new company

Add an entry to `experience`. Order does not matter: the timeline is sorted newest first.
If you move on, add an `end` date to the old current role and add the new one without `end`.

```ts
{
  id: "new-company",                // unique, URL-safe
  company: "New Company",
  designation: "Lead Engineer",
  employmentType: "Full-time",
  start: "2027-02",                 // leave out `end` for a current role
  location: "Chennai, Tamil Nadu, India",
  industry: "Healthcare",
  description: "One or two sentences.",
  responsibilities: ["…", "…"],     // optional, becomes an expandable list
  technologies: ["React.js", "TypeScript"],
},
```

Then set `personalInformation.currentEmployerStart` and `organisation`. Overlapping positions
at one company should be **one** entry. A company that appears twice is counted once in
"IT Organisations". Optional logo: add `public/company-logos/<id>.svg` (or `.png`/`.webp`).

## 4. Add a certification

Add an entry to `certifications.items`. The three required choices are `category` and `type`:

```ts
{
  id: "google-cloud-digital-leader",   // unique, also the asset file name
  title: "Cloud Digital Leader",
  issuer: "Google",
  category: "Generative AI",           // Generative AI | Agentic AI | AI Development Tools
                                       // | Front-End Development | Professional Development
  type: "professional-certification",  // professional-certification | skill-badge
                                       // | course-completion | workshop | professional-learning
  issued: "2027-03",                   // optional
  expires: "2030-03",                  // optional. Expiry status is calculated automatically
  credentialId: "ABC123",              // optional, only if you are happy to publish it
  verifyUrl: "https://…",              // optional. No URL, no Verify button
  featured: true,                      // optional. Featured items are shown first and in the collapsed view
},
```

Use `professional-certification` only for real certifications. Courses, workshops and badges have
their own types. Use `programmeUrl` (not `verifyUrl`) for a programme page that does not verify
an individual credential. The stat "Unique Credentials and Learning Records" counts published entries.

## 5. Add a certificate PDF or image

Name the file after the certification `id` and put it in `public/certificates/`:

```
public/certificates/google-cloud-digital-leader.pdf     (or .png .jpg .jpeg .webp)
public/certificates/google-cloud-digital-leader-thumb.webp   (optional card thumbnail)
```

That is all. The card gets **View certificate** and **Download** buttons and the preview modal
works for that file type. Without a file, those buttons are not shown. PDFs are only loaded when
someone opens the preview. For PDFs, add a `-thumb` image if you want a picture on the card;
for image certificates the image is used as its own thumbnail.

## 6. Update certificate verification URLs

Change `verifyUrl` on the entry. Remove the line to hide the Verify button. Open every link in a
browser before publishing. Some issuers (Google Skills, House of Edtech) block automated link
checkers, so a script cannot confirm them.

## 7. Add a project

Add an entry to `projects.items`:

```ts
{
  id: "my-app",
  title: "My App",
  subtitle: "One-line tagline",
  categories: ["Business Applications"],   // AI Applications | Healthcare | Finance
                                           // | Business Applications | Client Work | AI Agents | Experiments
  projectType: "Independent Project",
  status: "live",                          // live | completed | in-development | prototype | learning-project
  featured: true,
  description: "Short description.",
  problem: "…", solution: "…",
  features: ["…"], stack: ["React", "…"], aiIntegration: ["…"],
  screenshotAlt: "Dashboard with anonymised demo data",
  liveUrl: "https://…", repoUrl: "https://github.com/…", caseStudyUrl: "https://…",
},
```

Screenshot: `public/projects/my-app.webp` (16:9, about 1280×720, **anonymised data only**). Buttons appear
only for URLs you provide. Category filter buttons appear only for categories that have a published project.
Do not name a client unless they have confirmed in writing that you may.

## 8. Change a project from prototype to live

```ts
status: "live",
liveUrl: "https://my-app.vercel.app",
```

Remove `published: false` if the project was hidden.

## 9. Add technical skills

Add to a group in `technicalSkills.groups`, or add a whole group:

```ts
{ name: "TypeScript", level: "professional" }
```

Levels: `professional` (used in a paid role), `hands-on` (projects or labs), `learning`, `foundational`.
Leave `level` out when you cannot back the claim. A course or certificate alone does not justify `professional`.

## 10. Update the resume

Put the PDF at **`public/resume/Naveen-Udayakumar-Resume.pdf`**. The Download Resume buttons in
the hero and contact section appear automatically once the file exists, and stay hidden until
then. To use another name, change `resume.file`.

## 11. Change availability

Edit `availability.indicator` (hero line next to the dot) and `availability.openTo` (list in the
contact section). Set `indicator` to `""` to hide the hero line.

## 12. Configure the contact form

The form posts to `api/contact.ts`, a Vercel function that sends email through
[Resend](https://resend.com). Set three **environment variables** in Vercel
(Project → Settings → Environment Variables), then redeploy:

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | API key from your Resend account |
| `CONTACT_TO_EMAIL` | Address that should receive messages |
| `CONTACT_FROM_EMAIL` | A sender address allowed by your Resend account |

`.env.example` lists the names. For local testing, copy it to `.env` (never commit `.env`) and
run `npx vercel dev`. `npm run dev` alone does not run `api/`.

Until the variables exist, the endpoint answers "not configured", the form shows an honest error
and offers a prefilled email link. The site never shows "Message sent" unless the email provider
accepted the message. Protection against spam is a hidden trap field, a minimum fill time, same-origin
checking and server-side validation. There is no rate limiting; add one (for example Vercel
WAF rules) if you see abuse.

To change the enquiry types, edit `contact.enquiryTypes` **and** `ENQUIRY_TYPES` in `api/contact.ts`.

## 13. Update social links

Edit `socialLinks`. They appear in the hero, contact section, footer and structured data.

```ts
{ label: "GitHub", url: "https://github.com/naveengautham", kind: "github" },
```

## Story and editorial content

### "Who am I" chapters (`whoAmI`)

Five first-person chapters, shown as tabs on wider screens and an accordion on phones. Edit the
text in `whoAmI.chapters`; add or remove a chapter by adding or removing an object. Chapters never
rotate by themselves.

```ts
{ id: "journey", title: "My Journey", paragraphs: ["First paragraph (shown larger).", "Next paragraph…"] }
```

- `{{experienceYears}}` becomes the calculated number of years ("Over the past 7 years").
- `[[NaviBloom|project:navibloom]]` links to that project's case study. If the project is unpublished,
  it shows as plain text. `[[Services|section:services]]` links to a page section.
- Keep family names, photographs, financial amounts and medical details out of this text.

### Engineering principles (`engineeringPhilosophy`)

Four principles under "Who am I". Edit `heading` and the `principles` list (title and one line each).

### Career timeline (`careerEvolution`)

One timeline combines milestones with your employment. Each milestone has a `year` (a four-digit year or
`"Next"`) and a `text`. Add `experienceId` to show that company's card under the milestone:

```ts
{ id: "join-new-co", year: "2027", text: "Joined New Co.", experienceId: "new-co" }
```

Milestones are sorted newest first (`"Next"` on top); milestones with the same year keep file order.
A company in `experience` that no milestone mentions still appears, at its start year. The Education block
below the timeline comes from `education`.

### Projects as case studies

Each project row shows a one-sentence problem (`problemSummary`, or `learningObjective` for learning
projects). **Read the case study** expands whatever else you provide:

| Field | Shown as |
|---|---|
| `problem`, `motivation`, `solution`, `contribution` | The problem, My motivation, The solution, My contribution |
| `features`, `stack`, `aiIntegration` | Key features, Technology, AI integration |
| `challenges`, `lessons` | Technical challenges, Lessons learned |
| `liveUrl`, `repoUrl`, `caseStudyUrl` | Live application, View GitHub, Full write-up |

Blocks without data are not shown. Only write challenges and lessons that are true. A project with none of
these fields has no case-study button. `https://your-site/#project-<id>` opens that case study directly.

### Currently exploring (`learningJourney.exploring`)

A list of `{ title, description }` shown above the learning lists, with a note that these are exploration
areas and not proficiency claims. There are no ratings by design.

### Visitor cards (`visitorCards`)

Two cards above the contact section. Each action has a `kind`:

- `"section"` with a `sectionId`: scrolls to that section; hidden if the section is not shown.
- `"resume"`: downloads the resume; hidden until the resume file exists.
- `"discuss"`: scrolls to the contact form and preselects `enquiryType` when it is one of
  `contact.enquiryTypes`.

A card with no available actions is not shown.

### Design behaviour

Animations are light CSS and respect the "reduce motion" setting: with it on, content appears at once, numbers
show their final value, the portrait does not drift and smooth scrolling is off. Screen readers always get the
final numbers. The grain texture, scroll progress line and large section numerals are decorative and hidden from
assistive technology.

## 14. Run locally

Requires Node.js 20.19+ or 22.12+ (check with `node -v`).

```bash
npm install
npm run dev          # http://localhost:5173
npm run test         # unit and component tests
npm run typecheck    # TypeScript
```

## 15. Build

```bash
npm run build        # output in dist/
npm run preview      # serve dist/ locally at http://localhost:4173
```

The build also writes `robots.txt`, `sitemap.xml`, the SEO tags in `index.html` and the structured
data, all generated from `portfolioData.ts`. The years in the meta description are calculated at build time,
so they refresh on every deploy.

## 16. Deploy to Vercel

The project deploys as a standard Vite site: Vercel detects it, runs `npm run build` and serves
`dist/`. The `api/` folder becomes a serverless function automatically.

1. Push the branch to GitHub and review the preview deployment Vercel creates for it.
2. Add the three environment variables from section 12 (Production and Preview).
3. Merge to `main` to deploy to production.

If you add a custom domain, change `seoMetadata.siteUrl` so the canonical URL, Open Graph URL and
sitemap match. To enable a social preview image, add `public/og-image.png` (1200×630); the tags
appear automatically.
