# Professional Services direct inquiry — candidate release gate

The showroom's existing email handoff remains the default. The new server endpoint uses the same Resend transport settings as /api/connect and sends only to the established TA-14 institutional inquiry mailbox. It does not charge, contract, certify, or grant authority.

## Activation (preview first)

Configure the following server-only variables for the professional-services-review preview branch, not production:
- RESEND_API_KEY — approved least-privilege sending credential.
- TA14_CONTACT_FROM — verified Resend sender address (do not use an unverified Gmail From).
- TA14_PROFESSIONAL_INQUIRY_ENABLED=true — explicit activation switch. Missing, false, or incomplete configuration disables direct delivery; email handoff remains available.

No secret values belong in source control. The deployment must be rebuilt after configuration changes. No paid plan or provider purchase is authorized by this change.

## Qualification

1. Verify existing illustrations, prices, original guide, and engagement boundaries.
2. Exercise every service-specific link at desktop and mobile widths.
3. Test missing credentials, invalid/cross-origin/oversized inquiries, provider rejection, provider timeout and same-attempt retry. Verify no false receipt confirmation.
4. Before enabling direct delivery, configure and verify a durable public-endpoint abuse/rate-limit control (e.g. deployment firewall); origin checking, validation, client single-flight, honeypot and provider idempotency alone are not global rate limiting.
5. Use a single clearly labeled synthetic inquiry in the isolated preview; independently locate it in institutional Gmail by reference/subject and verify details. HTTP 202 and provider reference alone are not mailbox receipt.
6. Verify preview indexing protection and branch isolation. Run full application qualification and resolve merge conflicts if present.
7. Obtain founder approval before any production merge, activation, or deployment. Do not treat this candidate as delivered or commercially released.

Provider acceptance is distinct from inbox receipt, and no submission initiates paid work. No attachments, sensitive material, or payment fields are accepted. No new database, recurring service, or production environment change is included.
