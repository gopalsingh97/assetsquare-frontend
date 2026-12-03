# Assetsquare — Small units. Real ownership.

Frontend (Person 2) · PS12 Fractional Real Estate Portal

React + Vite + Tailwind + TanStack Query + React Hook Form + Zod + Recharts + Lucide + React Hot Toast.

## Run
```bash
cd client            # copy this folder over your repo's client/ (see "Merging" below)
cp .env.example .env # set VITE_API_URL
npm install
npm run dev          # http://localhost:5173
```
Backend must be running at `VITE_API_URL` (default `http://localhost:5000/api/v1`).

## Merging into the team repo
1. `git checkout -b feature/frontend-ui`
2. Copy `src/` files into your existing `client/src`. **Do not overwrite** Person 3's auth files.
3. If Person 3 already has `AuthContext` / `ProtectedRoute`: delete `src/context/AuthContext.jsx` and
   `src/routes/ProtectedRoute.jsx`, then fix the 6 imports of `@/context/AuthContext` and the `ProtectedRoute` import in
   `routes/AppRoutes.jsx`. `pages/public/Login.jsx` and `Signup.jsx` are working temporary pages (POST /auth/login, /auth/register); Person 3 can swap them.
4. Merge `package.json` dependencies, `tailwind.config.js` colours/fonts and `index.css`.

## Pages (routes follow PS12 §9)
Public: `/`, `/properties`, `/properties/:id` · Investor: `/investor`, `/investor/portfolio`,
`/investor/invest/:id`, `/investor/wallet`, `/investor/kyc`, `/investor/enquiries`, `/investor/notifications`.
Broker/Admin routes belong to Person 3.

## Photos
Hero, about, login/signup, property-type tiles and property fallbacks use Unsplash photos hot-linked from `src/assets/images.js` (needs internet; verify they load). Real property photos come from the API (`images[0].url`); the type-based photo is only a fallback. To use your own, put files in `public/images` and edit `images.js`.

## Rules followed
- Money is **paise** everywhere; converted only in `utils/formatINR.js`.
- No financial logic in the UI. Amount/ownership on checkout are labelled *estimate*; the success screen shows only the
  server's response. The Return Calculator is an estimator, as PS12 §12 allows.
- No mock data. Every page reads from the API with loading / empty / error states.
- Footer carries the required academic-project disclaimer. No regulatory claims anywhere.

## ⚠️ Assumptions to confirm with Person 1 / Person 3 (I could not see the backend)
| # | Assumption | Where to change |
|---|---|---|
| 1 | JWT stored in `localStorage` under `accessToken` and sent as `Bearer` | `.env` `VITE_TOKEN_KEY`, `api/client.js` |
| 2 | `GET /properties` `minPrice`/`maxPrice` are in **paise** | `pages/public/Marketplace.jsx` |
| 3 | `GET /properties` supports `sort` values like `unitPrice`, `-expectedAppreciationPct`, `-rentalYieldPct` | `components/property/PropertyFilters.jsx` |
| 4 | **Funding % filter**: needs `minFunding`/`maxFunding` params. Hidden until set `FEATURES.fundingFilter = true` | `utils/statusConfig.js` |
| 5 | `GET /portfolio/summary` returns `totalInvested`, `currentValue`, `totalPayouts`, `overallRoi`/`roiPct`, `propertiesCount`, `allocation:[{title,amount}]` | `pages/investor/Dashboard.jsx` (`pick(...)`) |
| 6 | `GET /investments/me` items have populated `propertyId` (or `property`), plus optional `currentValue` | `hooks/queries.js` `normalizeInvestment` |
| 7 | `GET /wallet` returns `{ balance }` (paise) | `layouts/InvestorLayout.jsx`, `Wallet.jsx`, `Checkout.jsx` |
| 8 | `POST /wallet/topup/order` body `{amount}` (paise) → `{ orderId|id, keyId|key, amount, mock? }`; `POST /wallet/topup/verify` body `{orderId, paymentId, signature, mock?}` | `pages/investor/Wallet.jsx` |
| 9 | `POST /wallet/withdraw` body `{amount (paise), bankDetails:{accountName,accountNumber,ifsc}}` | `pages/investor/Wallet.jsx` |
| 10 | `POST /kyc` multipart fields `idDocument`, `selfie`; user object has `kyc.status` | `pages/investor/Kyc.jsx` |
| 11 | `POST /enquiries/:id/reply` body `{ text }`; enquiries have `messages:[{from,text,at}]` | `api/enquiries.js` |
| 12 | `GET /transactions` accepts `type`, `page`, `limit`, `sort` (date-range filter UI not added: param names unknown) | `pages/investor/Wallet.jsx` |
| 13 | No public stats endpoint exists → landing page has no "total raised / investors" strip | ask for `GET /public/stats` |
| 14 | No endpoint lists the investor's own withdrawal requests → status not shown | ask Person 1 |
| 15 | No investment-preview endpoint → checkout shows labelled estimates | optional |

## Not built (owned by others)
Forgot password, Broker module, Admin module, shared 403/404 (403/404 are simple placeholders). After login, brokers/admins are sent to /broker or /admin, which exist only once Person 3 adds them.

## Status
Written without access to the repo, backend or npm network — **not yet compiled or run**. First step on your machine:
`npm install && npm run dev`, then fix any import path or field-name mismatches using the table above.
