# SICRETY CLUB — V098M integration audit (partial source)

Baseline: V098L, user checkpoint efb60ed. The local review uses a reconstructed subset of the source, not a full production checkout. The user's build and 100 tests passed on V098L. This is not a production security certification.

## NFT-first boundaries

- Authentication: wallet challenge with nonce, origin/domain, chain ID, expiry and replay protection. Membership contract address and token ID must be validated against a trusted registry and finalized chain state. Never trust a browser-selected role or a simulated holding. Revalidate ownership after transfer/reorg; revoke sessions and entitlements when appropriate.
- Authorization: server checks every protected operation; membership role, account ownership, staff delegation, blocks, privacy and entitlement are separate checks. Subscription validity and NFT benefits require issuer, asset identity, scope, expiry and revocation rules. An NFT is not proof of age or legal identity.
- Commerce: external Swap and Launchpool own issuance and liquidity. Club accepts only verified asset references and supported payment policy. Store chain ID, contract address, token ID where applicable, decimals, integer amount, offer ID/version and quote expiry. No inferred token price. Fees require an official versioned policy; no real settlement until integrated. Idempotency, finality, refunds and reconciliations are mandatory.
- Personal information: profiles, media, messages, appointments, customer and employee records stay off-chain; no private addresses or live GPS in public metadata. Media URLs require authorization; browser storage is not a security boundary.
- Presence and calls: server-derived presence with expiration, consent and block checks; camera preview is not remote calling. Real messaging, calls and streaming need authentication, access control, moderation and lifecycle management.

## Findings in inspected subset

- Fixed: private storefront visitor preview leaked profile media and offers. Visitor now fails closed unless the profile is public. Owner preview remains available. Free-text service location no longer displayed to visitors. This is a UI policy, not a backend control.
- Fixed: legacy communities removed from storefront projection and unreachable rendering branch. Legacy reducers/tests still exist; removal requires complete source and migration review.
- Observed: MemberExperience uses empty media array and empty new-profile posts. User build still bundles six member image files; remaining import paths need a full repository audit before deletion.
- Observed: financial records and token references are simulated; must never be treated as proof of settlement or ownership.
- Observed: PersonalPreview saves via browser IndexedDB; the complete persistence implementation and browser behavior are not validated by this partial audit.

## Release gates (not completed)

1. Full checkout: audit all routes, legacy community references, bundled demo images, role navigation, dependencies and storage migrations.
2. Browser tests on desktop/mobile and both themes: create/edit/delete, reload persistence, blocked storage, media lifecycle, keyboard navigation, errors and empty states for all three roles.
3. Cross-module flows: plans and service prices to showcase, product stock, staff assignments and calendars, benefits and entitlement previews, marketing dates, finance and currencies. Check permissions on every transition.
4. Confirm private profile, blocked user, expired subscription and NFT ownership transfer never disclose content or authorize a protected action. Actual authorization tests require server/contract integration.
5. Define and review API and contract schemas before implementation; separate simulated from verified records. No real payments, minting, reservations or remote communication in this frontend phase.
6. Run complete tests, build and static route checks; approve visual review before publishing. Production launch requires additional integration/security testing.
