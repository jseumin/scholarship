(function (root) {
  const STATUS_LABELS = {
    enrolled: "재학생",
    freshman: "신입생",
    transfer: "편입생",
    readmission: "재입학생",
    returning: "복학생",
  };

  function evaluateEligibility(program, profile, now) {
    const currentTime = now || new Date();
    const checks = [];

    if (!profile.schoolStage || !program.schoolStages.includes(profile.schoolStage)) {
      return {
        status: "not-applicable",
        checks: [{ label: "학교급", result: "no", detail: "이 공고는 대학생 대상입니다." }],
      };
    }

    checks.push({ label: "학교급", result: "yes", detail: "대학생 대상 공고입니다." });

    if (program.studentStatuses.length === 0) {
      checks.push({ label: "학적 세부 조건", result: "unknown", detail: "공고 본문에서 학적별 세부 자격을 확인해 주세요." });
    } else if (!profile.studentStatus) {
      checks.push({ label: "학적", result: "unknown", detail: "현재 학적 정보를 확인해 주세요." });
    } else if (program.studentStatuses.includes(profile.studentStatus)) {
      checks.push({
        label: "학적",
        result: "yes",
        detail: `${STATUS_LABELS[profile.studentStatus]} 신청 가능 공고입니다.`,
      });
    } else {
      checks.push({ label: "학적", result: "no", detail: "공고에 안내된 학적과 일치하지 않습니다." });
    }

    if (program.rules.requiresConfirmedUniversity) {
      if (profile.universityConfirmed === "yes") {
        checks.push({ label: "소속 대학 확정", result: "yes", detail: "공고상 소속 대학이 확정되어야 합니다." });
      } else if (profile.universityConfirmed === "no") {
        checks.push({
          label: "소속 대학 확정",
          result: "no",
          detail: "1차 신청은 소속 대학이 확정된 학생 대상입니다. 공고는 미정인 신·편입생에게 2차 신청을 안내합니다.",
        });
      } else {
        checks.push({ label: "소속 대학 확정", result: "unknown", detail: "소속 대학 확정 여부를 확인해 주세요." });
      }
    }

    if (program.rules.fullTuitionSupport === "review") {
      if (profile.fullTuitionSupport === "no") {
        checks.push({ label: "등록금 전액 지원", result: "yes", detail: "전액 지원 대상이 아니라고 답했습니다." });
      } else if (profile.fullTuitionSupport === "yes") {
        checks.push({
          label: "등록금 전액 지원",
          result: "unknown",
          detail: "원칙적으로 제외될 수 있지만 공고에 명시된 예외가 있어 별도 확인이 필요합니다.",
        });
      } else {
        checks.push({ label: "등록금 전액 지원", result: "unknown", detail: "전액 지원 여부를 확인해 주세요." });
      }
    }

    const applicationStart = new Date(program.applicationStart);
    const applicationEnd = new Date(program.applicationEnd);
    let status;
    if (currentTime < applicationStart) {
      status = "upcoming";
    } else if (currentTime >= applicationEnd) {
      status = "closed";
    } else if (checks.some((check) => check.result === "no")) {
      status = "not-match";
    } else if (checks.some((check) => check.result === "unknown")) {
      status = "review";
    } else {
      status = "potential";
    }

    return { status, checks };
  }

  root.evaluateScholarshipEligibility = evaluateEligibility;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { evaluateScholarshipEligibility: evaluateEligibility };
  }
})(globalThis);
