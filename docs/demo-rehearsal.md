# NearFix synthetic rehearsal

Run `npm run demo:fixtures` to print synthetic example records and an end-to-end scenario. This script **does not access or modify AWS** and does not create Cognito users. It contains no personal identities. Use only a designated development backend, with separate test customer, provider, unrelated customer and admin accounts. Create categories, provider listings and availability via the appropriate authenticated interfaces. Never use real CNIC or sensitive attachments in a demo.

1. Sign in; verify Cognito-verified roles and switch to the intended workspace if both roles are authorized.
2. Customer finds the available plumbing listing in Demo Area A, saves it, sends a booking and opens its conversation. Verify an offline and an irrelevant service cannot accidentally be offered as available.
3. The provider sees the same booking, proposes a new time and price; the customer approves or rejects. Accepted booking proceeds through arrival, start and completion.
4. Review the completed service exactly once under the actual customer identity. Verify chat and bookings are not visible to the unrelated test identity.
5. Admin checks the overview, provider verification and support tickets, including their status and audit events. The displayed fare totals are booking values rather than actual payment transactions.
6. Check missing route (404), loading, empty and failed network states. The service request helper composes only the user's details; it is not an AI diagnosis. Google login is configured; phone OTP is not simulated.

Without a configured test backend, successful builds and local unit tests verify only code and interfaces, not cloud integration or native device behavior.
