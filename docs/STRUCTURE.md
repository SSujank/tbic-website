# Project structure

The code is organised **by feature**. Everything for one feature (its pages, their styles, its parts and its data
service) lives in one folder. Every page and component has its own folder with **two files**:

| File | What's in it |
| --- | --- |
| `SomethingPage.jsx` | The page's HTML (written as JSX) and its JavaScript (what happens when you click, type, submit…) |
| `SomethingPage.css` | Styles that only this page uses. Each page's outer element has a class like `page-something` |

Shared styles live in `src/styles`; shared building blocks live in `src/components`.

```
src/
├── main.jsx                  Starting point: loads global styles, starts the app
├── app/                      App shell
│   ├── App.jsx               Router + logged-in user
│   ├── routes.jsx            Every URL → which page (pages load only when opened)
│   ├── ProtectedRoute.jsx    Blocks member/admin pages by role
│   └── ErrorBoundary/        Friendly message if a page crashes
│
├── styles/                   Site-wide styles
│   ├── bootstrap-theme.scss  TBIC colours, fonts and sizes fed into Bootstrap + CSS variables
│   ├── base.css              Accessibility (focus ring, text size, reduced motion), buttons, tables
│   ├── utilities.css         Reusable classes: .hero, .panel-dark, .eyebrow, .check-list, .mw-42 …
│   └── print.css             Clean printouts (receipts, attendee lists)
│
├── layouts/                  Page frames
│   ├── PublicLayout/         Header + page + footer (every page)
│   ├── MemberLayout/         Member tabs (Dashboard, My events, Messages …)
│   └── AdminLayout/          Admin console sidebar
│
├── components/               Shared building blocks
│   ├── SiteHeader/           Top bar, menu, text-size control, notifications, account menu
│   ├── SiteFooter/
│   ├── Logo/   Avatar/   Icon/
│   └── ui/                   Loading, alerts, form Field, PageHeader, StatusBadge, DateBlock, RichText,
│                             validation helpers — import them all from '@/components/ui'
│
├── features/                 One folder per feature
│   ├── home/                 HomePage
│   ├── info/                 About, What Is A Brain Injury, Privacy, 404
│   ├── auth/                 Login/Register, Forgot password, Profile, AuthContext, authService
│   ├── events/               Events, Event detail, Workshops, My events
│   │   ├── components/       EventRow, EventRegisterPanel
│   │   ├── admin/            Manage events, Event form, Attendees
│   │   └── eventsService.js
│   ├── donations/            Donate, Thank you, My donations, admin/Donations, donationsService
│   ├── content/              News + Resources
│   │   ├── news/   resources/   admin/ (content list + editor)
│   │   └── contentService.js
│   ├── contact/              Contact, Get Involved, ContactForm, admin/Enquiries, contactService
│   ├── messages/             Inbox, Conversation, New message, messagesService
│   ├── community/            Forum, Post, admin/Forum moderation, forumService
│   ├── dashboard/            Member dashboard
│   ├── search/               Site search
│   ├── notifications/        notificationsService (bell menu is in SiteHeader)
│   └── admin/                Overview, Users & roles, Activity log, usersService, reportsService
│
├── lib/                      Helpers used everywhere
│   ├── mockDb.js             Sample database in the browser (replaced by the real API later)
│   ├── mockApi.js            Fakes network delay
│   ├── useAsync.js           Load data with loading/error states
│   ├── format.js             Dates, money, times (Australian formats)
│   └── csv.js                CSV downloads
│
└── mocks/                    Sample data (JSON)
```

## Rules of thumb

- **Imports use `@/`**, which means the `src` folder: `import { Field } from '@/components/ui'`.
  No more `../../../`.
- **New page?** Make a folder inside its feature (`features/events/NewThingPage/`) with
  `NewThingPage.jsx` + `NewThingPage.css`, then add one line to `app/routes.jsx`.
- **Pages never read sample data directly.** They call their feature's service (e.g. `eventsService.getAll()`).
  When the Express API is ready, only the service files change.
- **Colours** come from CSS variables: `var(--tbic-green)`, `var(--tbic-gold)`, `var(--tbic-deep)`,
  `var(--tbic-sand)`, `var(--tbic-muted)`, `var(--tbic-border)`.
- **No inline styles.** Put styles in the page's or component's `.css` file. The only exceptions are
  the two bar/progress widths that are calculated from data.
