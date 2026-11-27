const stageLabels = {
  elementary: "초등학생",
  middle: "중학생",
  high: "고등학생",
  university: "대학생",
  graduate: "대학원생",
  other: "학교 밖 청소년·기타",
};

const verdicts = {
  potential: { label: "일부 조건 확인됨", description: "입력한 조건은 공고의 확인 가능한 항목과 일치합니다. 아래 세부 심사 기준은 공고에서 추가로 확인해 주세요." },
  review: { label: "추가 확인 필요", description: "입력한 조건만으로 지원 가능 여부를 확정할 수 없습니다. 표시된 확인 항목과 원문 공고를 살펴보세요." },
  "not-match": { label: "이번 1차 신청 대상과 다를 수 있어요", description: "입력한 내용이 공고에 명시된 신청 조건과 맞지 않습니다. 다음 신청 차수나 예외 기준을 공식 공고에서 확인해 주세요." },
  upcoming: { label: "신청 시작 전", description: "공고에 안내된 신청 시작 전입니다. 일정이 변경될 수 있으니 원문을 확인해 주세요." },
  closed: { label: "신청 기간 종료", description: "현재 신청 기간은 끝났습니다. 다음 차수나 다음 학기 공고를 확인해 주세요." },
  "not-applicable": { label: "대상 학교급 아님", description: "현재 관리 중인 이 공고의 대상 학교급과 일치하지 않습니다." },
};

const form = document.querySelector("#finder-form");
const stageSelect = document.querySelector("#school-stage");
const universityDetails = document.querySelector("#university-details");
const universityFields = [...universityDetails.querySelectorAll("select")];
const results = document.querySelector("#results");
const resultGrid = document.querySelector("#result-grid");
const resultsSummary = document.querySelector("#results-summary");
const resetButton = document.querySelector("#reset-button");

function formatDate(value) {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function updateUniversityFields() {
  const isUniversity = stageSelect.value === "university";
  universityDetails.hidden = !isUniversity;
  universityFields.forEach((field) => {
    field.disabled = !isUniversity;
    field.required = isUniversity;
  });
}

function createCheckItem(check) {
  const item = document.createElement("li");
  item.className = `eligibility-check eligibility-check--${check.result}`;

  const marker = document.createElement("span");
  marker.className = "eligibility-check-marker";
  marker.setAttribute("aria-hidden", "true");
  marker.textContent = check.result === "yes" ? "✓" : check.result === "no" ? "×" : "?";

  const text = document.createElement("span");
  text.textContent = `${check.label}: ${check.detail}`;
  item.append(marker, text);
  return item;
}

function createProgramCard(program, profile, now) {
  const evaluation = window.evaluateScholarshipEligibility(program, profile, now);
  const verdict = verdicts[evaluation.status];
  const card = document.createElement("article");
  card.className = "result-card";

  const top = document.createElement("div");
  top.className = "result-card-top";

  const category = document.createElement("span");
  category.className = "result-tag";
  category.textContent = program.category;

  const state = document.createElement("span");
  state.className = `eligibility-state eligibility-state--${evaluation.status}`;
  state.textContent = verdict.label;
  top.append(category, state);

  const title = document.createElement("h4");
  title.textContent = program.title;

  const description = document.createElement("p");
  description.className = "result-description";
  description.textContent = program.description;

  const dateList = document.createElement("ul");
  dateList.className = "program-dates";
  [
    `신청: ${formatDate(program.applicationStart)} ~ ${formatDate(program.applicationEnd)}`,
    `서류 제출·가구원 동의: ${formatDate(program.documentsEnd)}까지`,
  ].forEach((date) => {
    const item = document.createElement("li");
    item.textContent = date;
    dateList.append(item);
  });

  const explanation = document.createElement("p");
  explanation.className = "verdict-description";
  explanation.textContent = verdict.description;

  const checks = document.createElement("ul");
  checks.className = "eligibility-checks";
  evaluation.checks.forEach((check) => checks.append(createCheckItem(check)));

  const manualTitle = document.createElement("p");
  manualTitle.className = "manual-check-title";
  manualTitle.textContent = "공고에서 추가 확인할 항목";

  const manualChecks = document.createElement("ul");
  manualChecks.className = "manual-checks";
  program.unresolvedRequirements.forEach((requirement) => {
    const item = document.createElement("li");
    item.textContent = requirement;
    manualChecks.append(item);
  });

  const sourceMeta = document.createElement("p");
  sourceMeta.className = "source-meta";
  sourceMeta.textContent = `공고일 ${program.sourcePublishedAt} · 내용 확인 ${program.sourceCheckedAt}`;

  const sourceLink = document.createElement("a");
  sourceLink.className = "result-link";
  sourceLink.href = program.sourceUrl;
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.textContent = `원문 공고: ${program.sourceTitle} ↗`;

  card.append(top, title, description, dateList, explanation, checks, manualTitle, manualChecks, sourceMeta, sourceLink);
  return card;
}

function renderRecommendations(profile) {
  const programs = window.scholarshipCatalog.filter((program) => program.schoolStages.includes(profile.schoolStage));
  resultsSummary.textContent = programs.length
    ? `${stageLabels[profile.schoolStage]} 대상 공식 공고 ${programs.length}건을 확인했어요.`
    : `${stageLabels[profile.schoolStage]} 대상 공고는 아직 등록되지 않았어요. 확인하지 않은 자격을 추정해 추천하지 않습니다.`;

  resultGrid.replaceChildren();
  if (programs.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-results";
    empty.textContent = "새 공고가 등록되면 여기에 표시됩니다. 학교·지역 장학 담당 기관의 최신 안내도 함께 확인해 주세요.";
    resultGrid.append(empty);
  } else {
    const now = new Date();
    programs.forEach((program) => resultGrid.append(createProgramCard(program, profile, now)));
  }

  results.hidden = false;
}

stageSelect.addEventListener("change", updateUniversityFields);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const profile = {
    schoolStage: formData.get("schoolStage"),
    studentStatus: formData.get("studentStatus"),
    universityConfirmed: formData.get("universityConfirmed"),
    fullTuitionSupport: formData.get("fullTuitionSupport"),
  };

  renderRecommendations(profile);
  results.scrollIntoView({ behavior: "smooth", block: "start" });
});

resetButton.addEventListener("click", () => {
  form.reset();
  updateUniversityFields();
  results.hidden = true;
  document.querySelector("#finder-title").scrollIntoView({ behavior: "smooth", block: "start" });
});

updateUniversityFields();
