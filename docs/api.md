# Prime Solar API integration

The production build calls `https://primesolar.onrender.com`. To use the sibling Express server on its default port, put the following line in the frontend's `.env.local` and restart Vite or rebuild.

```dotenv
VITE_API_ORIGIN=http://localhost:5000
```

Supply the origin alone. API calls use `/api` and inventory previews and fulfillment attachments use `/uploads`. Switch to a test server before submitting changes. The production default can modify real data. Sign out before switching servers because browser storage belongs to the frontend origin.

## Authentication

The login form posts `{ email, password }` and stores the JSON response in local storage under `userInfo`. Subsequent Axios requests send `Authorization: Bearer <token>` using the token from that response. The backend checks roles on restricted operations. Leave secrets and credentials out of Vite environment variables.

## Requests in the original bundle

These paths are relative to `/api`. The list comes from static inspection of the 86 request sites in `primesolar/assets/index-Dr_KbrcD.js` and the Express routes under `primesolar-backend/src/routes`. It describes the UI's requests, excluding backend-only webhooks. Live services were not exercised for this audit.

| Path | Methods |
| --- | --- |
| `/auth/login` | POST |
| `/auth/profile` | PUT |
| `/auth/facebook/connect`, `/auth/facebook/disconnect` | POST |
| `/dashboard/stats` | GET |
| `/notifications` | GET |
| `/notifications/read-all` | PATCH |
| `/staff` | GET, POST |
| `/staff/analytics` | GET |
| `/staff/:id` | GET, PUT, DELETE |
| `/staff/:id/toggle-status` | PATCH |
| `/contacts` | GET, POST |
| `/contacts/bulk` | POST, DELETE |
| `/contacts/assign` | PATCH |
| `/contacts/:id` | GET, PATCH, DELETE |
| `/contacts/:id/convert` | POST |
| `/leads` | GET, POST |
| `/leads/:id` | GET, PATCH |
| `/leads/:id/log-view-phone` | POST |
| `/quotations` | GET, POST |
| `/quotations/:id` | GET, PUT |
| `/quotations/:id/fulfillment`, `/quotations/:id/emi-status` | PATCH |
| `/payments` | GET, POST |
| `/invoices` | GET, POST |
| `/invoices/:id` | DELETE |
| `/product-prices` | GET, POST |
| `/product-prices/:id` | PUT, DELETE |
| `/inventory` | GET, POST |
| `/inventory/:id` | PATCH, DELETE |
| `/inventory/bulk` | POST |
| `/estimations` | GET, POST |
| `/estimations/:id/status` | PATCH |
| `/upload` | POST |

## Response and payload details

- The contact list returns `contacts`, `totalContacts`, `totalPages` and `currentPage`. With `fetchAll=true` it returns an array directly. Bulk contact deletion sends `{ contactIds }` in the DELETE body. Assignments send `{ contactIds, assignedTo }` with a null assignee to unassign.
- Orders use `GET /quotations?isOrder=true`. Fulfillment updates carry `{ status, comment, attachment }`. An attachment contains the uploaded file's URL and name.
- Inventory imports send `{ items }`. Uploads use multipart field `file` with a 10 MiB server limit. The server returns a relative URL. The supplied upload route lacks authentication middleware even though the UI sends a token.

## External dependencies

The referral clipboard link and embedded Google Form use separate Google Forms URLs. Facebook connection uses the v19.0 OAuth dialog and Graph API account lookup, then posts `{ userAccessToken, selectedPageId }` to the backend. Its redirect URI uses the frontend origin plus `/dashboard/settings`. Changing the backend origin leaves those external integrations pointed at the original providers.
