# The Brain Injury Community — Website (frontend)

The new TBIC website, built from our approved prototype (*Design and Technical Analysis Report*).
React + React Router + Bootstrap 5. This is the **frontend**: it runs on realistic sample data
in the browser, so it can be demonstrated and user-tested before the Express/MySQL backend exists.

## Run it

**Mac:** double-click **`Start TBIC Website.command`**.
The first time it installs everything (about a minute), then opens the site in your browser.
Keep the Terminal window open while you use the site; close it to stop.

**Windows:** double-click **`Start TBIC Website.bat`**.

**VS Code:** open the folder, go to **Run and Debug** (▷ on the left) and press **Run TBIC website**.
Or in the terminal: `npm install` then `npm run dev`.

Needs Node.js 20 or newer (https://nodejs.org).

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Member | member@test.com | password123 |
| Administrator | admin@test.com | password123 |

Donation test cards: `4242 4242 4242 4242` (works) and `4000 0000 0000 0002` (declined), any future expiry, any 3 digits.

Everything you do (registrations, donations, messages, posts, admin changes) is saved in your browser.
Use **Reset demo data** in the footer to start fresh.

## What's included

**Visitors:** Home, About, What Is A Brain Injury, Events (filter, search, inline registration), Event page,
Workshops, Resources (search, topics), News, Get Involved (volunteer form), Contact, Donate (one-off/monthly,
impact panel, in-memory gifts), Search, Login/Register, Forgot password, Privacy, 404.

**Members:** Dashboard (events, saved resources, messages, notifications), My events (registered / waitlisted /
past, cancel), Saved resources, Messages, My donations (financial-year totals, CSV for tax time),
Profile & privacy (contact preferences, change password), Community forum (post, reply, report).

**Administrators:** Overview (stats, 6-month donations chart, activity, members, export), Users & roles
(search, change role, suspend), Content & resources (create/edit/publish/delete, categories, file attachment),
Events (create/edit/cancel, capacity, attendee + waitlist lists, check-in CSV), Donations (date range, CSV/print),
Forum moderation (review reports, hide, delete), Enquiries, Activity log (filter, CSV).

Events have **waitlists**: when an event is full people join the waitlist, and they're moved up automatically
(with a notification) when someone cancels or capacity increases.

## Accessibility (WCAG 2.1 AA)

- The device's own system font, 18px base size, and an **A / A+ / A++ text-size control** in the top bar.
- All colour pairs at least 4.5:1 contrast; status always shown as words, not colour alone.
- Every page checked with axe-core (0 WCAG A/AA violations), keyboard focus ring, skip link,
  labelled form fields with spoken error messages, focus moves to the first error.
- Works from 320px phones to large desktops; respects "reduce motion".

## Project structure

Organised by feature, with every page and component in its own folder as a `.jsx` file (HTML + JavaScript)
plus a `.css` file. See **[docs/STRUCTURE.md](docs/STRUCTURE.md)** for the full map and the rules for adding pages.

```
src/
  app/          routes, role protection, error screen
  styles/       Bootstrap theme, base, utilities, print
  layouts/      public, member, admin frames
  components/   header, footer, logo, avatar, icons, shared ui
  features/     home, info, auth, events, donations, content, contact,
                messages, community, dashboard, search, notifications, admin
  lib/          sample database, data loading, formatting, CSV
  mocks/        sample data
```

### Connecting the backend (Trimester 2)

Each function in the feature services (`src/features/*/*Service.js`) matches one REST endpoint from the design report
(e.g. `eventsService.register` → `POST /api/v1/events/:id/registrations`). Replace the
`mockRequest(...)` body with a `fetch()` call; the pages won't need to change. The donation form's card
fields will be replaced by Stripe's secure card element so card numbers never touch our code.
