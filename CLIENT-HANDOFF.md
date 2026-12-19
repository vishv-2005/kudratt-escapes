# Kudratt Escapes owner handoff

## Direct publishing

Open /owner and enter the owner password to access the trip library. Use New trip to publish. Use Edit trip beside any listing to change its text, pricing, days, photos or PDF. Leaving the upload fields blank preserves existing media. A trip keeps its original public URL after edits.

Use Season beside a trip to choose its visible months, pause it, or restore year-round availability. Save the schedule to apply it. The schedule repeats each year in India time.

The local owner password is stored in .env.local. Keep it private.

## What to ask the owner

- Which email should receive the private publishing invitation? Which WhatsApp number and inbox should customers use for booking?
- For your first trip, please send its name, destination, dates or season, pickup point, duration, price basis and availability. Please include day-by-day stops, inclusions, exclusions, one cover photo and any gallery photos you have permission to publish.
- Which existing packages, prices, testimonials and business statistics can we publish? Please confirm the office address and send your approved booking, cancellation and privacy terms.

## Deployment

Use a Node server with HTTPS and persistent writable storage. Set AGENCY_OWNER_PASSWORD to a long private password in the hosting environment. Set AGENCY_TRIPS_DIRECTORY to a private persistent directory, outside public assets, and back it up. Locally it defaults to .agency-trips. Hosts with ephemeral or read-only storage require a persistent volume or a storage adapter. Direct publishing requires no Sanity configuration.

For inquiry email, configure RESEND_API_KEY, a verified INQUIRY_FROM and staff INQUIRY_TO. For a self-hosted inquiry inbox, set SUBMISSIONS_DIRECTORY to monitored private persistent storage. Before launch, publish an approved trip and confirm the agency receives a visitor inquiry.
