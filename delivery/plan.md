# Delivery plan: dependent claim privacy

| Scenario ID | Requirement | Code to change | Unit test name | Gherkin scenario |
| --- | --- | --- | --- | --- |
| 001-US3-AS1 | 001-FR-011: For a 16-year-old with known privacy facts and no confidential request, show routine claims and hide sensitive claims. | Implement the adolescent sensitivity rule in `src/claim-visibility.js`. | `001-US3-AS1: shows routine and hides sensitive adolescent claims` | none |
| 001-US3-AS2 | 001-FR-011: Hide claims when the confidential-request status is unknown, including for a child under 13. | Make the policy in `src/claim-visibility.js` fail closed when `confidential` is unknown. | `001-US3-AS2: hides claims when confidential status is unknown` | none |
| 001-US3-AS3 | 001-FR-011: A confidential child's claims must not affect the subscriber's list response. | Implement the confidential-request rule in `src/claim-visibility.js`; exercise the existing filtering in `src/claim-status.js` without changing that file. | `001-US3-AS3: makes a confidential child's list match an empty list` | A confidential child looks like a child with no claims |
| 001-US3-AS4 | 001-FR-012: Hidden adolescent claims must not affect any field of the claim-list response. | Implement sensitive-claim hiding in `src/claim-visibility.js`; exercise the existing list filtering and aggregation in `src/claim-status.js` without changing that file. | `001-US3-AS4: keeps hidden adolescent claims out of the list response` | A sensitive adolescent claim leaves no trace in the list |
| 001-US3-AS5 | 001-FR-012: Adult claims are private, and the privacy message must not depend on whether claims exist. | Implement the adult visibility rule in `src/claim-visibility.js`; exercise the existing adult message and list behavior in `src/claim-status.js` without changing that file. | `001-US3-AS5: keeps adult list responses independent of claims` | An adult dependent's privacy message reveals no claims |
| 001-US3-AS6 | 001-FR-013: A hidden claim lookup must have the same status and body as a nonexistent claim. | Implement sensitive-claim hiding in `src/claim-visibility.js`; exercise the existing lookup filtering and 404 response in `src/claim-status.js` without changing that file. | `001-US3-AS6: makes a hidden claim lookup match a missing claim` | A hidden claim looks like a claim that does not exist |

## Conflicts and open questions

- **Conflicts:** None identified between the approved spec, feature scenarios, and existing `src/claim-status.js` behavior. The policy implementation remains the only planned source change, as specified by the proposal.
- **Open question — Gherkin coverage:** The feature has no tagged scenarios for 001-US3-AS1 or 001-US3-AS2. Their behaviors are mapped to unit tests above; confirm whether additional acceptance scenarios are desired.
- **Open question — authorization coverage:** 001-FR-013 requires authenticated subscribers, and `src/claim-status.js` already rejects unauthenticated or non-subscriber callers. No supplied Gherkin scenario verifies those rejection paths; confirm whether separate unit coverage is expected.

## Human review

Reviewed by: Abigail Altig
Decision: Approved for test-first implementation
Checked: one row per scenario ID; only src/claim-visibility.js changes; no spec or feature edits