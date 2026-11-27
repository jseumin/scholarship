const assert = require("node:assert/strict");
const test = require("node:test");
const { evaluateScholarshipEligibility } = require("../eligibility.js");
require("../scholarship-catalog.js");

const [nationalScholarship, workStudy] = globalThis.scholarshipCatalog;
const activeDate = new Date("2026-12-01T10:00:00+09:00");

function universityProfile(overrides) {
  return {
    schoolStage: "university",
    studentStatus: "freshman",
    universityConfirmed: "yes",
    fullTuitionSupport: "no",
    ...overrides,
  };
}

test("flags the national scholarship as a partial match during its application period", () => {
  const result = evaluateScholarshipEligibility(
    nationalScholarship,
    universityProfile(),
    activeDate,
  );

  assert.equal(result.status, "potential");
  assert.ok(result.checks.every((check) => check.result === "yes"));
});

test("does not match KOSAF university notices to a high-school profile", () => {
  const result = evaluateScholarshipEligibility(
    nationalScholarship,
    universityProfile({ schoolStage: "high" }),
    activeDate,
  );

  assert.equal(result.status, "not-applicable");
});

test("flags an unconfirmed university for first-round work-study as not matching", () => {
  const result = evaluateScholarshipEligibility(
    workStudy,
    universityProfile({ universityConfirmed: "no" }),
    activeDate,
  );

  assert.equal(result.status, "not-match");
  assert.ok(result.checks.some((check) => check.label === "소속 대학 확정" && check.result === "no"));
});

test("keeps unknown university affiliation in manual review", () => {
  const result = evaluateScholarshipEligibility(
    workStudy,
    universityProfile({ universityConfirmed: "unknown" }),
    activeDate,
  );

  assert.equal(result.status, "review");
});

test("does not assume unstated work-study academic-status rules", () => {
  const result = evaluateScholarshipEligibility(
    workStudy,
    universityProfile(),
    activeDate,
  );

  assert.equal(result.status, "review");
  assert.ok(result.checks.some((check) => check.label === "학적 세부 조건" && check.result === "unknown"));
});

test("keeps a full-tuition support exception in manual review", () => {
  const result = evaluateScholarshipEligibility(
    nationalScholarship,
    universityProfile({ fullTuitionSupport: "yes" }),
    activeDate,
  );

  assert.equal(result.status, "review");
  assert.ok(result.checks.some((check) => check.label === "등록금 전액 지원" && check.result === "unknown"));
});

test("reports an application window that has closed", () => {
  const result = evaluateScholarshipEligibility(
    nationalScholarship,
    universityProfile(),
    new Date("2027-01-08T09:00:00+09:00"),
  );

  assert.equal(result.status, "closed");
});

test("treats the exact application deadline as closed", () => {
  const result = evaluateScholarshipEligibility(
    nationalScholarship,
    universityProfile(),
    new Date("2027-01-07T18:00:00+09:00"),
  );

  assert.equal(result.status, "closed");
});
