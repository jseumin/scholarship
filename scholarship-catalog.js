(function (root) {
  root.scholarshipCatalog = [
  {
    id: "kosaf-national-scholarship-2027-spring-round-1",
    title: "2027년 1학기 국가장학금 1차 신청",
    provider: "한국장학재단",
    category: "국가장학금",
    description: "2027년 1학기 국가장학금 1차 학생 신청 공고입니다.",
    schoolStages: ["university"],
    studentStatuses: ["enrolled", "freshman", "transfer", "readmission", "returning"],
    applicationStart: "2026-11-24T09:00:00+09:00",
    applicationEnd: "2027-01-07T18:00:00+09:00",
    documentsEnd: "2027-01-14T18:00:00+09:00",
    sourcePublishedAt: "2026-11-20",
    sourceCheckedAt: "2026-11-27",
    sourceUrl: "https://www.kosaf.go.kr/ko/notice.do?mode=view&searchStr=&searchType=&page=1&ctgrId1=0000000002&ctgrId2=&seqNo=21508",
    sourceTitle: "2027년 1학기 국가장학금 1차 신청 일정 및 신청매뉴얼 안내",
    sourceFacts: [
      "신청 대상은 재학생·신입생·편입생·재입학생·복학생 등 모든 학적입니다.",
      "등록금 전액을 지원받는 교육지원대상자는 원칙적으로 지원 대상에서 제외되며, 공고에 명시된 예외가 있습니다.",
    ],
    unresolvedRequirements: [
      "학자금 지원구간, 성적·이수학점, 대학별 지원 가능 여부 등 세부 심사 기준",
      "등록금 전액 지원 대상인 경우 공고상 예외 적용 여부",
    ],
    rules: {
      fullTuitionSupport: "review",
    },
  },
  {
    id: "kosaf-work-study-2027-spring-round-1",
    title: "2027년 1학기 1차 국가근로장학금 학생신청",
    provider: "한국장학재단",
    category: "국가근로장학금",
    description: "2027년 1학기 국가근로장학금 1차 학생 신청 공고입니다.",
    schoolStages: ["university"],
    studentStatuses: [],
    applicationStart: "2026-11-24T09:00:00+09:00",
    applicationEnd: "2027-01-07T18:00:00+09:00",
    documentsEnd: "2027-01-14T18:00:00+09:00",
    sourcePublishedAt: "2026-11-19",
    sourceCheckedAt: "2026-11-27",
    sourceUrl: "https://www.kosaf.go.kr/ko/notice.do?mode=view&searchStr=&searchType=&page=1&ctgrId1=0000000002&ctgrId2=&seqNo=21507",
    sourceTitle: "2027년 1학기 1차 국가근로장학금 학생신청 안내",
    sourceFacts: [
      "2027년 국가근로장학금 사업 참여 대학의 소속 대학이 확정된 학생이 신청할 수 있습니다.",
      "소속 대학이 미정인 신·편입생은 2차 학생 신청 기간을 이용해야 합니다.",
      "학자금 지원구간 산정 이후 근로할 수 있으며, 장학금은 근로 시간에 따라 지급됩니다.",
    ],
    unresolvedRequirements: [
      "소속 대학의 2027년 국가근로장학금 참여 여부",
      "학자금 지원구간 및 소속 대학의 자체 선발 기준",
    ],
    rules: {
      requiresConfirmedUniversity: true,
    },
  },
  ];
})(globalThis);
