import test from 'node:test';
import assert from 'node:assert/strict';
import { canViewDependentClaim } from '../src/claim-visibility.js';
import { findDependentClaim, listDependentClaims } from '../src/claim-status.js';

const routineClaim = {
  id: 'SYN-ROUTINE',
  status: 'Processed',
  billed: 100,
  planPaid: 80,
  sensitive: false
};

const sensitiveClaim = {
  id: 'SYN-SENSITIVE',
  status: 'Denied',
  billed: 900,
  planPaid: 0,
  sensitive: true
};

function makeInput(age, confidential, claims) {
  return {
    authenticated: true,
    subscriber: true,
    dependent: { age, confidential },
    claims
  };
}

test('001-US3-AS1: shows routine and hides sensitive adolescent claims', () => {
  assert.equal(canViewDependentClaim({
    age: 16,
    confidential: false,
    sensitive: false
  }), true);
  assert.equal(canViewDependentClaim({
    age: 16,
    confidential: false,
    sensitive: true
  }), false);
});

test('001-US3-AS2: hides claims when confidential status is unknown', () => {
  assert.equal(canViewDependentClaim({
    age: 9,
    confidential: undefined,
    sensitive: false
  }), false);
});

test("001-US3-AS3: makes a confidential child's list match an empty list", () => {
  const confidentialResponse = listDependentClaims(
    makeInput(9, true, [routineClaim, sensitiveClaim])
  );
  const emptyResponse = listDependentClaims(makeInput(9, false, []));

  assert.deepEqual(confidentialResponse, emptyResponse);
});

test('001-US3-AS4: keeps hidden adolescent claims out of the list response', () => {
  const responseWithSensitiveClaim = listDependentClaims(
    makeInput(16, false, [routineClaim, sensitiveClaim])
  );
  const responseWithRoutineClaimOnly = listDependentClaims(
    makeInput(16, false, [routineClaim])
  );

  assert.deepEqual(responseWithSensitiveClaim, responseWithRoutineClaimOnly);
});

test('001-US3-AS5: keeps adult list responses independent of claims', () => {
  const responseWithClaims = listDependentClaims(
    makeInput(19, false, [routineClaim, sensitiveClaim])
  );
  const responseWithoutClaims = listDependentClaims(makeInput(19, false, []));

  assert.deepEqual(responseWithClaims, responseWithoutClaims);
  assert.equal(responseWithClaims.message, "Adult dependents' claims are private.");
  assert.equal(responseWithoutClaims.message, "Adult dependents' claims are private.");
});

test('001-US3-AS6: makes a hidden claim lookup match a missing claim', () => {
  const input = makeInput(16, false, [routineClaim, sensitiveClaim]);
  const hiddenClaimResponse = findDependentClaim(input, 'SYN-SENSITIVE');
  const missingClaimResponse = findDependentClaim(input, 'SYN-MISSING');

  assert.deepEqual(hiddenClaimResponse, missingClaimResponse);
  assert.equal(hiddenClaimResponse.status, 404);
});
