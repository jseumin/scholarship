const stageLabels = {
  elementary: "초등학생",
  middle: "중학생",
  high: "고등학생",
  university: "대학생",
  graduate: "대학원생",
  other: "학교 밖 청소년·기타",
};

const opportunities = [
  {
    id: "education",
    icon: "⌂",
    tag: "초·중·고",
    title: "교육비·교육급여 지원",
    description: "교육급여와 교육비 지원 대상 및 신청 안내를 공식 복지 정보에서 확인해 보세요.",
    stages: ["elementary", "middle", "high"],
    interests: ["income"],
    url: "https://www.bokjiro.go.kr/",
    link: "복지로에서 확인",
  },
  {
    id: "national",
    icon: "✳",
    tag: "대학생",
    title: "국가장학금·학자금 지원",
    description: "대학생 대상 국가장학금과 학자금 지원의 최신 자격·신청 일정을 확인해 보세요.",
    stages: ["university"],
    interests: ["income"],
    url: "https://www.kosaf.go.kr/",
    link: "한국장학재단에서 확인",
  },
  {
    id: "regional",
    icon: "⌖",
    tag: "지역별",
    title: "지역 장학재단·인재육성 장학금",
    description: "시·도 및 시·군·구별 재단의 거주 기간, 학교 소재지, 신청 자격을 확인해 보세요.",
    stages: ["elementary", "middle", "high", "university", "graduate", "other"],
    interests: ["regional"],
    url: "https://www.gov.kr/",
    link: "정부24에서 지역 기관 찾기",
  },
  {
    id: "school",
    icon: "◎",
    tag: "학교별",
    title: "학교·교육청 장학 공고",
    description: "학교 장학 담당 부서나 교육청에서 성적·특기·가정 형편별 공고를 확인해 보세요.",
    stages: ["elementary", "middle", "high", "university", "graduate"],
    interests: ["academic", "talent"],
    url: null,
    link: null,
  },
  {
    id: "foundation",
    icon: "◇",
    tag: "재단·민간",
    title: "재단·민간 장학금",
    description: "분야별 재단의 모집 공고에서 지원 대상, 제출 서류, 추천 조건을 확인해 보세요.",
    stages: ["elementary", "middle", "high", "university", "graduate", "other"],
    interests: ["academic", "talent"],
    url: null,
    link: null,
  },
  {
    id: "youth",
    icon: "✦",
    tag: "청소년",
    title: "청소년 대상 지원 사업",
    description: "학교 밖 청소년 지원 기관과 지자체의 교육·진로 지원 사업을 함께 살펴보세요.",
    stages: ["other"],
    interests: [],
    url: "https://www.gov.kr/",
    link: "정부24에서 확인",
  },
];

const form = document.querySelector("#finder-form");
const results = document.querySelector("#results");
const resultGrid = document.querySelector("#result-grid");
const resultsSummary = document.querySelector("#results-summary");
const resetButton = document.querySelector("#reset-button");

function getRecommendations(stage, region, interests) {
  return opportunities.filter((opportunity) => {
    if (!opportunity.stages.includes(stage)) return false;
    if (opportunity.id === "regional") return region !== "all" || interests.includes("regional");
    if (opportunity.id === "foundation") return true;
    if (opportunity.id === "youth") return true;
    if (interests.length === 0) return true;
    return opportunity.interests.some((interest) => interests.includes(interest));
  });
}

function renderRecommendations(recommendations, stage, region) {
  const stageName = stageLabels[stage];
  const regionName = document.querySelector("#region").selectedOptions[0].textContent;
  resultsSummary.textContent = `${stageName} 대상 정보 중 먼저 확인할 만한 ${recommendations.length}가지 유형을 정리했어요.${region !== "all" ? ` ${regionName}의 지역 장학 공고도 포함했어요.` : ""}`;

  resultGrid.replaceChildren();
  recommendations.forEach((opportunity) => {
    const card = document.createElement("article");
    card.className = "result-card";

    const top = document.createElement("div");
    top.className = "result-card-top";

    const icon = document.createElement("span");
    icon.className = "result-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = opportunity.icon;

    const tag = document.createElement("span");
    tag.className = "result-tag";
    tag.textContent = opportunity.tag;
    top.append(icon, tag);

    const title = document.createElement("h4");
    title.textContent = opportunity.title;

    const description = document.createElement("p");
    description.textContent = opportunity.description;

    card.append(top, title, description);
    if (opportunity.url && opportunity.link) {
      const link = document.createElement("a");
      link.className = "result-link";
      link.href = opportunity.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${opportunity.link} ↗`;
      card.append(link);
    }

    resultGrid.append(card);
  });

  results.hidden = false;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const stage = formData.get("schoolStage");
  const region = formData.get("region");
  const interests = formData.getAll("interest");
  const recommendations = getRecommendations(stage, region, interests);

  renderRecommendations(recommendations, stage, region);
  results.scrollIntoView({ behavior: "smooth", block: "start" });
});

resetButton.addEventListener("click", () => {
  form.reset();
  results.hidden = true;
  document.querySelector("#finder-title").scrollIntoView({ behavior: "smooth", block: "start" });
});
