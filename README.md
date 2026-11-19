# TBIC Website – Frontend

React (Vite) + React Router + Bootstrap 5. Frontend phase: all data is mock data, login is fake.

## Run it
```
npm install
npm run dev        # http://localhost:5173
```
In dev mode a yellow **Dev role** box (bottom right) switches between Guest / Member / Admin.
The Login page also has temporary "Log in as member / admin" buttons.

## Who owns what
| Folder | Owner |
| --- | --- |
| `src/routes`, `src/context`, `src/layouts` | Sujan |
| `src/components`, `src/styles` | Yaduraj |
| `features/auth, dashboard, events, donations, admin-users, admin-events, admin-reports` | Sujan |
| `features/public, news, resources, messages, admin-news, admin-resources, admin-moderation` | Yaduraj |

Every page starts as a placeholder that shows its owner. Replace it with the real page.

## Rules
- Pages get data from `src/services/<feature>Service.js`, never straight from `src/mocks/*.json`.
  See `eventsService.js` for the pattern.
- New page? Add the route in `src/routes/AppRoutes.jsx`.
- Use the shared components in `src/components` and the theme in `src/styles/theme.scss`.
- Branch `feature/<page-name>` → PR → merge to `main`. `main` must always run.
- No review after 48 hours and the PR only touches your own folders → merge it yourself.
- Run `npm run format` before committing.
