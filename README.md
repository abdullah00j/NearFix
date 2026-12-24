# NearFix web

NearFix is a BSCS capstone for customers to discover local service providers, request bookings and follow their progress, with provider and administrator workspaces. The web app is React, TypeScript, Vite and AWS Amplify Gen 2. The mobile app uses the same development backend.

## Local development

1. `npm install`
2. Copy your generated **development** `amplify_outputs.json` to the project root (ignored by Git). Never commit it or share AWS credentials. If the configuration is missing the site shows a setup message, not fake login.
3. `npm run dev` for the Vite development server. Google auth is supported by the current Cognito configuration; phone OTP is not simulated. Verify deployed callback URLs for the development app client.
4. For synthetic verification-document rehearsal only, start with `VITE_NEARFIX_ENABLE_TEST_UPLOADS=true`. Leave this disabled for real identity documents until the separate shared-backend migration and access policies have been reviewed and tested.

## Checks and demonstration

- `npm test` tests role selection, booking transitions and a synthetic service request/fixture generator.
- `npm run build` compiles TypeScript and bundles the web application.
- `npm run demo:fixtures` emits a synthetic rehearsal fixture without making any network requests or AWS writes. See [demo rehearsal](docs/demo-rehearsal.md).

Core web flows: customer discovery and favourites, request helper, booking negotiation/lifecycle and chat, completed-booking reviews, provider application status, provider business/service management, notifications, support, account preferences and admin oversight. Service fees displayed as PKR are the existing numeric values, not converted foreign currency; the payment/payout screens show booking/service-value estimates, not financial transactions. The request helper intentionally doesn't claim AI diagnosis.

This web-completion branch is compatible with the current development API and does **not** modify or deploy the shared Amplify schema. Frontend guards do not replace server authorization. Coordinated backend hardening and live development tests are separate review gates before real-user deployment. Both clients must be tested against the same configured development stack.
