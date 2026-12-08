# CourseMaster Frontend — Patch Notes

## Changes

- Standardized authentication token storage and request headers.
- Removed the development route bypass and hard-coded demo JWTs from the login screen.
- Made protected routes verify the current session and require an administrator for `/admin`.
- Hydrated the Redux user after a page reload and removed the duplicate dashboard enrollment fetch.
- Corrected the enrollment-list response handling.
- Fixed course price formatting and batch selection to use the MongoDB batch `_id`.
- Corrected lesson-completion checks to compare lesson IDs.
- Added an enrollment check before rendering the course player.
- Made the video player responsive and corrected the pending-assignment status label.
- Prevented the student dashboard from displaying `NaN%` before course statistics load.
- Corrected navbar active-state styling and removed Profile links that pointed to a route that does not exist.
- Updated the README live URL and API base-URL example.

## Verification

- JavaScript/JSX syntax parsing passed for all 49 frontend source files.
- Token save/read/clear check passed using a mocked browser `localStorage`.
- A full Vite build and ESLint run were not completed because the npm registry dependency was unavailable in the audit environment. Run `npm ci`, `npm run lint`, and `npm run build` locally before submission.
