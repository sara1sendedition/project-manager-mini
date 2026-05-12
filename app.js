const STORAGE_KEY = "focus-planner-v1";

function getTodayKey() {
  return formatDate(new Date());
}

function defaultSettings() {
  return {
    dailyBudgetMinutes: 240,
    workWindowStart: "09:00",
    workWindowEnd: "18:00",
    clipBusyToWorkWindow: true,
    googleClientId: "",
    googleAccessToken: null,
    googleExpiresAt: null
  };
}

const seedTasks = [
  // Daily
  { id: uid(), title: "Comment Converter: reply to all flagged comments", horizon: "daily", bucket: "Comment Converter", estimate: 30, actual: null, completions: {} },
  { id: uid(), title: "Clear inbox", horizon: "daily", bucket: "Daily Ops", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Fix app bugs the same day they are reported", horizon: "daily", bucket: "App", estimate: 45, actual: null, completions: {} },
  // Weekly — Instagram (each reel/post is its own task)
  { id: uid(), title: "IG: Reel 1 of 3", horizon: "weekly", bucket: "Instagram", estimate: 60, actual: null, completions: {} },
  { id: uid(), title: "IG: Reel 2 of 3", horizon: "weekly", bucket: "Instagram", estimate: 60, actual: null, completions: {} },
  { id: uid(), title: "IG: Reel 3 of 3 (CTA to newsletter)", horizon: "weekly", bucket: "Instagram", estimate: 60, actual: null, completions: {} },
  { id: uid(), title: "IG: Photo post 1 of 2 (tips + CTA to newsletter)", horizon: "weekly", bucket: "Instagram", estimate: 45, actual: null, completions: {} },
  { id: uid(), title: "IG: Photo post 2 of 2 (tips + CTA to newsletter)", horizon: "weekly", bucket: "Instagram", estimate: 45, actual: null, completions: {} },
  { id: uid(), title: "IG: Carousel 1 of 2 (CTA to save for next session)", horizon: "weekly", bucket: "Instagram", estimate: 60, actual: null, completions: {} },
  { id: uid(), title: "IG: Carousel 2 of 2 (CTA to save for next session)", horizon: "weekly", bucket: "Instagram", estimate: 60, actual: null, completions: {} },
  // Weekly — YouTube
  { id: uid(), title: "YT: Short 1 of 3", horizon: "weekly", bucket: "YouTube", estimate: 60, actual: null, completions: {} },
  { id: uid(), title: "YT: Short 2 of 3", horizon: "weekly", bucket: "YouTube", estimate: 60, actual: null, completions: {} },
  { id: uid(), title: "YT: Short 3 of 3 (CTA to newsletter)", horizon: "weekly", bucket: "YouTube", estimate: 60, actual: null, completions: {} },
  { id: uid(), title: "YT: Community carousel 1 of 2 (CTA to save)", horizon: "weekly", bucket: "YouTube", estimate: 45, actual: null, completions: {} },
  { id: uid(), title: "YT: Community carousel 2 of 2 (CTA to save)", horizon: "weekly", bucket: "YouTube", estimate: 45, actual: null, completions: {} },
  { id: uid(), title: "YT: Photo post 1 of 2 (tips in caption)", horizon: "weekly", bucket: "YouTube", estimate: 40, actual: null, completions: {} },
  { id: uid(), title: "YT: Photo post 2 of 2 (tips in caption)", horizon: "weekly", bucket: "YouTube", estimate: 40, actual: null, completions: {} },
  // Weekly — TikTok
  { id: uid(), title: "TT: Short 1 of 3", horizon: "weekly", bucket: "TikTok", estimate: 55, actual: null, completions: {} },
  { id: uid(), title: "TT: Short 2 of 3", horizon: "weekly", bucket: "TikTok", estimate: 55, actual: null, completions: {} },
  { id: uid(), title: "TT: Short 3 of 3 (CTA to newsletter)", horizon: "weekly", bucket: "TikTok", estimate: 50, actual: null, completions: {} },
  { id: uid(), title: "TT: Carousel 1 of 2 (CTA to save)", horizon: "weekly", bucket: "TikTok", estimate: 45, actual: null, completions: {} },
  { id: uid(), title: "TT: Carousel 2 of 2 (CTA to save)", horizon: "weekly", bucket: "TikTok", estimate: 45, actual: null, completions: {} },
  { id: uid(), title: "SSOT update", horizon: "weekly", bucket: "Planning", estimate: 45, actual: null, completions: {} },
  { id: uid(), title: "Social post review", horizon: "weekly", bucket: "Analytics", estimate: 30, actual: null, completions: {} },
  { id: uid(), title: "Review top performing post", horizon: "weekly", bucket: "Analytics", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Review best CTA", horizon: "weekly", bucket: "Analytics", estimate: 20, actual: null, completions: {} },
  { id: uid(), title: "Review challenge participation", horizon: "weekly", bucket: "Analytics", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Review retention/churn", horizon: "weekly", bucket: "Analytics", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Review content published vs planned", horizon: "weekly", bucket: "Analytics", estimate: 30, actual: null, completions: {} },
  { id: uid(), title: "1 blog post", horizon: "weekly", bucket: "Content", estimate: 150, actual: null, completions: {} },
  { id: uid(), title: "Improve one: onboarding, landing page, CTA, challenge flow, analytics, retention email", horizon: "weekly", bucket: "Optimization", estimate: 120, actual: null, completions: {} },
  { id: uid(), title: "1 funnel element improved", horizon: "weekly", bucket: "Funnel", estimate: 90, actual: null, completions: {} },
  // Weekly — partnership pipeline
  { id: uid(), title: "Partnerships: identify 5 coaches/influencers/gyms", horizon: "weekly", bucket: "Partnerships", estimate: 45, actual: null, completions: {} },
  { id: uid(), title: "Partnerships: interact genuinely with their content", horizon: "weekly", bucket: "Partnerships", estimate: 40, actual: null, completions: {} },
  { id: uid(), title: "Partnerships: comment on their posts", horizon: "weekly", bucket: "Partnerships", estimate: 35, actual: null, completions: {} },
  { id: uid(), title: "Partnerships: share their ideas", horizon: "weekly", bucket: "Partnerships", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Partnerships: mention them in stories", horizon: "weekly", bucket: "Partnerships", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Partnerships: use their terminology in your content", horizon: "weekly", bucket: "Partnerships", estimate: 30, actual: null, completions: {} },
  { id: uid(), title: "Partnerships: send 2 outreach messages", horizon: "weekly", bucket: "Partnerships", estimate: 40, actual: null, completions: {} },
  { id: uid(), title: "Partnerships: invite 1 person into the challenge (free access to try)", horizon: "weekly", bucket: "Partnerships", estimate: 35, actual: null, completions: {} },
  // Monthly major deliverables
  { id: uid(), title: "Landing page", horizon: "monthly", bucket: "Monthly Challenge", estimate: 240, actual: null, completions: {} },
  { id: uid(), title: "App challenge (guided drills)", horizon: "monthly", bucket: "Monthly Challenge", estimate: 300, actual: null, completions: {} },
  { id: uid(), title: "Onboarding path", horizon: "monthly", bucket: "Monthly Challenge", estimate: 180, actual: null, completions: {} },
  { id: uid(), title: "Email campaign", horizon: "monthly", bucket: "Monthly Challenge", estimate: 120, actual: null, completions: {} },
  { id: uid(), title: "Email sequence", horizon: "monthly", bucket: "Monthly Challenge", estimate: 120, actual: null, completions: {} },
  { id: uid(), title: "Badge", horizon: "monthly", bucket: "Monthly Challenge", estimate: 90, actual: null, completions: {} },
  { id: uid(), title: "Social media posts (challenge package)", horizon: "monthly", bucket: "Monthly Challenge", estimate: 120, actual: null, completions: {} },
  // Monthly challenge campaign — broken into separate deliverables
  { id: uid(), title: "Week 1: Reel — diagnosis", horizon: "monthly", bucket: "Challenge Campaign", estimate: 55, actual: null, completions: {} },
  { id: uid(), title: "Week 1: Reel — drill", horizon: "monthly", bucket: "Challenge Campaign", estimate: 55, actual: null, completions: {} },
  { id: uid(), title: "Week 1: Carousel (pre-challenge)", horizon: "monthly", bucket: "Challenge Campaign", estimate: 50, actual: null, completions: {} },
  { id: uid(), title: "Week 1: Stories set (batch)", horizon: "monthly", bucket: "Challenge Campaign", estimate: 40, actual: null, completions: {} },
  { id: uid(), title: "Week 2: Reminders", horizon: "monthly", bucket: "Challenge Campaign", estimate: 45, actual: null, completions: {} },
  { id: uid(), title: "Week 2: Reposts / participant stories", horizon: "monthly", bucket: "Challenge Campaign", estimate: 50, actual: null, completions: {} },
  { id: uid(), title: "Week 2: Encouragement", horizon: "monthly", bucket: "Challenge Campaign", estimate: 35, actual: null, completions: {} },
  { id: uid(), title: "Week 2: Day 4 check-in — “How’s it feeling so far?”", horizon: "monthly", bucket: "Challenge Campaign", estimate: 45, actual: null, completions: {} },
  { id: uid(), title: "Week 3: Reinforcement + late joiners", horizon: "monthly", bucket: "Challenge Campaign", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Week 3: Challenge insights", horizon: "monthly", bucket: "Challenge Campaign", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Week 3: Common mistakes (participants noticed)", horizon: "monthly", bucket: "Challenge Campaign", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Week 3: Encouragement post", horizon: "monthly", bucket: "Challenge Campaign", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Week 3: Participant wins", horizon: "monthly", bucket: "Challenge Campaign", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Week 3: “Still time to join”", horizon: "monthly", bucket: "Challenge Campaign", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Week 3: One standout drill", horizon: "monthly", bucket: "Challenge Campaign", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Week 3: Mini transformations", horizon: "monthly", bucket: "Challenge Campaign", estimate: 25, actual: null, completions: {} },
  { id: uid(), title: "Week 3: FAQ / problem solving", horizon: "monthly", bucket: "Challenge Campaign", estimate: 20, actual: null, completions: {} },
  { id: uid(), title: "Week 4: Stories — testimonials", horizon: "monthly", bucket: "Challenge Campaign", estimate: 35, actual: null, completions: {} },
  { id: uid(), title: "Week 4: Screenshots", horizon: "monthly", bucket: "Challenge Campaign", estimate: 30, actual: null, completions: {} },
  { id: uid(), title: "Week 4: Feedback", horizon: "monthly", bucket: "Challenge Campaign", estimate: 30, actual: null, completions: {} },
  { id: uid(), title: "Week 4: Wins", horizon: "monthly", bucket: "Challenge Campaign", estimate: 30, actual: null, completions: {} },
  { id: uid(), title: "Week 4: Comments", horizon: "monthly", bucket: "Challenge Campaign", estimate: 30, actual: null, completions: {} },
  { id: uid(), title: "Week 4: UGC repost", horizon: "monthly", bucket: "Challenge Campaign", estimate: 35, actual: null, completions: {} }
];

/** One-time split of bundled tasks from older installs (matches previous seed titles). */
function migrateLegacyBundledTasks(tasks) {
  const migrations = [
    {
      title: "IG: 3 reels (1/3 CTA to newsletter)",
      horizon: "weekly",
      parts: [
        { title: "IG: Reel 1 of 3", estimate: 60 },
        { title: "IG: Reel 2 of 3", estimate: 60 },
        { title: "IG: Reel 3 of 3 (CTA to newsletter)", estimate: 60 }
      ]
    },
    {
      title: "IG: 2 photo posts (tips + CTA)",
      horizon: "weekly",
      parts: [
        { title: "IG: Photo post 1 of 2 (tips + CTA to newsletter)", estimate: 45 },
        { title: "IG: Photo post 2 of 2 (tips + CTA to newsletter)", estimate: 45 }
      ]
    },
    {
      title: "IG: 2 carousel posts (CTA to save)",
      horizon: "weekly",
      parts: [
        { title: "IG: Carousel 1 of 2 (CTA to save for next session)", estimate: 60 },
        { title: "IG: Carousel 2 of 2 (CTA to save for next session)", estimate: 60 }
      ]
    },
    {
      title: "YT: 3 shorts (1/3 CTA to newsletter)",
      horizon: "weekly",
      parts: [
        { title: "YT: Short 1 of 3", estimate: 60 },
        { title: "YT: Short 2 of 3", estimate: 60 },
        { title: "YT: Short 3 of 3 (CTA to newsletter)", estimate: 60 }
      ]
    },
    {
      title: "YT: 2 community carousels (CTA save)",
      horizon: "weekly",
      parts: [
        { title: "YT: Community carousel 1 of 2 (CTA to save)", estimate: 45 },
        { title: "YT: Community carousel 2 of 2 (CTA to save)", estimate: 45 }
      ]
    },
    {
      title: "YT: 2 photo posts with tips",
      horizon: "weekly",
      parts: [
        { title: "YT: Photo post 1 of 2 (tips in caption)", estimate: 40 },
        { title: "YT: Photo post 2 of 2 (tips in caption)", estimate: 40 }
      ]
    },
    {
      title: "TT: 3 shorts (1/3 CTA to newsletter)",
      horizon: "weekly",
      parts: [
        { title: "TT: Short 1 of 3", estimate: 55 },
        { title: "TT: Short 2 of 3", estimate: 55 },
        { title: "TT: Short 3 of 3 (CTA to newsletter)", estimate: 50 }
      ]
    },
    {
      title: "TT: 2 carousel posts (CTA save)",
      horizon: "weekly",
      parts: [
        { title: "TT: Carousel 1 of 2 (CTA to save)", estimate: 45 },
        { title: "TT: Carousel 2 of 2 (CTA to save)", estimate: 45 }
      ]
    },
    {
      title: "Week 1: 2 reels (diagnosis + drill), 1 carousel, stories",
      horizon: "monthly",
      parts: [
        { title: "Week 1: Reel — diagnosis", estimate: 55 },
        { title: "Week 1: Reel — drill", estimate: 55 },
        { title: "Week 1: Carousel (pre-challenge)", estimate: 50 },
        { title: "Week 1: Stories set (batch)", estimate: 40 }
      ]
    },
    {
      title: "Week 2: reminders, reposts, day-4 check-in",
      horizon: "monthly",
      parts: [
        { title: "Week 2: Reminders", estimate: 45 },
        { title: "Week 2: Reposts / participant stories", estimate: 50 },
        { title: "Week 2: Encouragement", estimate: 35 },
        { title: "Week 2: Day 4 check-in — “How’s it feeling so far?”", estimate: 45 }
      ]
    },
    {
      title: "Week 3: insights, mistakes, wins, FAQ, still-time-to-join",
      horizon: "monthly",
      parts: [
        { title: "Week 3: Reinforcement + late joiners", estimate: 25 },
        { title: "Week 3: Challenge insights", estimate: 25 },
        { title: "Week 3: Common mistakes (participants noticed)", estimate: 25 },
        { title: "Week 3: Encouragement post", estimate: 25 },
        { title: "Week 3: Participant wins", estimate: 25 },
        { title: "Week 3: “Still time to join”", estimate: 25 },
        { title: "Week 3: One standout drill", estimate: 25 },
        { title: "Week 3: Mini transformations", estimate: 25 },
        { title: "Week 3: FAQ / problem solving", estimate: 20 }
      ]
    },
    {
      title: "Week 4: testimonials, screenshots, UGC repost",
      horizon: "monthly",
      parts: [
        { title: "Week 4: Stories — testimonials", estimate: 35 },
        { title: "Week 4: Screenshots", estimate: 30 },
        { title: "Week 4: Feedback", estimate: 30 },
        { title: "Week 4: Wins", estimate: 30 },
        { title: "Week 4: Comments", estimate: 30 },
        { title: "Week 4: UGC repost", estimate: 35 }
      ]
    },
    {
      title: "Email campaign sequence",
      horizon: "monthly",
      parts: [
        { title: "Email campaign", estimate: 90 },
        { title: "Email sequence", estimate: 90 }
      ]
    },
    {
      title: "Badge social media posts package",
      horizon: "monthly",
      parts: [
        { title: "Badge", estimate: 60 },
        { title: "Social media posts (challenge package)", estimate: 60 }
      ]
    },
    {
      title: "Review top post, CTA, participation, retention/churn",
      horizon: "weekly",
      parts: [
        { title: "Social post review", estimate: 30 },
        { title: "Review top performing post", estimate: 25 },
        { title: "Review best CTA", estimate: 20 },
        { title: "Review challenge participation", estimate: 25 },
        { title: "Review retention/churn", estimate: 25 },
        { title: "Review content published vs planned", estimate: 30 }
      ]
    }
  ];

  let changed = false;
  const out = [...tasks];
  for (const m of migrations) {
    const idx = out.findIndex((t) => t.title === m.title && t.horizon === m.horizon);
    if (idx === -1) continue;
    const parent = out[idx];
    const bucket = parent.bucket || "General";
    const inherited = { ...(parent.completions || {}) };
    out.splice(idx, 1);
    const replacements = m.parts.map((p) => ({
      id: uid(),
      title: p.title,
      horizon: m.horizon,
      bucket,
      estimate: p.estimate,
      actual: parent.actual ?? null,
      completions: { ...inherited }
    }));
    out.splice(idx, 0, ...replacements);
    changed = true;
  }
  return { tasks: out, changed };
}

/** Rename tasks from older seed titles so lists match the latest checklist. */
function migrateLegacyTaskRenames(tasks) {
  const pairs = [
    ["Reply to all flagged comments", "Comment Converter: reply to all flagged comments"],
    ["SSOT update social posts", "SSOT update"],
    ["Landing page challenge refresh", "Landing page"],
    ["App challenge guided drills", "App challenge (guided drills)"],
    ["Onboarding path improvements", "Onboarding path"],
    ["Improve one: onboarding, landing page, CTA, flow, analytics, retention", "Improve one: onboarding, landing page, CTA, challenge flow, analytics, retention email"],
    ["Week 3: Standout drill highlight", "Week 3: One standout drill"],
    ["Week 4: Testimonials (stories)", "Week 4: Stories — testimonials"],
    ["Week 4: UGC repost batch", "Week 4: UGC repost"]
  ];
  let changed = false;
  const out = tasks.map((t) => {
    const hit = pairs.find(([from]) => from === t.title);
    if (!hit) return t;
    changed = true;
    return { ...t, title: hit[1] };
  });
  return { tasks: out, changed };
}

/** Split older Week 4 rows that combined two deliverables in one title. */
function migrateLegacyWeek4CombinedTitles(tasks) {
  const out = [...tasks];
  let changed = false;

  const splitOne = (fromTitle, firstTitle, secondTitle, firstEst, secondEst) => {
    const idx = out.findIndex((t) => t.title === fromTitle && t.horizon === "monthly");
    if (idx === -1) return;
    if (out.some((t) => t.title === secondTitle && t.horizon === "monthly")) return;
    const parent = out[idx];
    const bucket = parent.bucket || "Challenge Campaign";
    const inherited = { ...(parent.completions || {}) };
    out.splice(idx, 1, { ...parent, title: firstTitle, estimate: firstEst }, {
      id: uid(),
      title: secondTitle,
      horizon: "monthly",
      bucket,
      estimate: secondEst,
      actual: parent.actual ?? null,
      completions: { ...inherited }
    });
    changed = true;
  };

  splitOne("Week 4: Screenshots & feedback", "Week 4: Screenshots", "Week 4: Feedback", 30, 30);
  splitOne("Week 4: Wins & comments highlights", "Week 4: Wins", "Week 4: Comments", 30, 30);

  return { tasks: out, changed };
}

let state = loadState();

/** @type {{ busyMinutes: number|null, fetchedAt: number|null, error: string|null }} */
let calendarSnapshot = { busyMinutes: null, fetchedAt: null, error: null };

const refs = {
  tabs: document.querySelectorAll(".tab-button"),
  today: document.querySelector("#tab-today"),
  focus: document.querySelector("#tab-focus"),
  week: document.querySelector("#tab-week"),
  month: document.querySelector("#tab-month"),
  timeline: document.querySelector("#tab-timeline"),
  settings: document.querySelector("#tab-settings"),
  form: document.querySelector("#addTaskForm"),
  name: document.querySelector("#taskName"),
  horizon: document.querySelector("#taskHorizon"),
  bucket: document.querySelector("#taskBucket"),
  estimate: document.querySelector("#taskEstimate"),
  streak: document.querySelector("#streakValue"),
  template: document.querySelector("#taskTemplate"),
  stats: document.querySelector("#statsContent")
};

init();

function init() {
  wireTabs();
  wireForm();
  render();
  maybeRefreshCalendarAfterLoad();
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { tasks: seedTasks, activeTab: "today", estimateHistory: [], settings: defaultSettings() };
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed.tasks || !Array.isArray(parsed.tasks)) throw new Error("Bad state");
    const mig = migrateLegacyBundledTasks(parsed.tasks);
    let nextTasks = mig.tasks;
    let dirty = mig.changed;
    const ren = migrateLegacyTaskRenames(nextTasks);
    nextTasks = ren.tasks;
    if (ren.changed) dirty = true;
    const w4 = migrateLegacyWeek4CombinedTitles(nextTasks);
    nextTasks = w4.tasks;
    if (w4.changed) dirty = true;
    if (dirty) {
      parsed.tasks = nextTasks;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
    return {
      ...parsed,
      tasks: nextTasks,
      activeTab: parsed.activeTab || "today",
      estimateHistory: parsed.estimateHistory || [],
      settings: { ...defaultSettings(), ...(parsed.settings || {}) }
    };
  } catch {
    return { tasks: seedTasks, activeTab: "today", estimateHistory: [], settings: defaultSettings() };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function wireTabs() {
  refs.tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      saveState();
      renderTabs();
    });
  });
}

function wireForm() {
  refs.form.addEventListener("submit", (e) => {
    e.preventDefault();
    state.tasks.push({
      id: uid(),
      title: refs.name.value.trim(),
      horizon: refs.horizon.value,
      bucket: refs.bucket.value.trim() || "General",
      estimate: Number(refs.estimate.value),
      actual: null,
      completions: {}
    });
    refs.form.reset();
    refs.estimate.value = 30;
    saveState();
    render();
  });
}

function render() {
  renderTabs();
  renderTodayTab();
  renderFocusTab();
  renderTaskPanel(refs.week, "weekly");
  renderTaskPanel(refs.month, "monthly");
  renderTimeline();
  renderSettingsTab();
  renderStats();
  refs.streak.textContent = `${calcStreak()} days`;
}

function renderTodayTab() {
  refs.today.innerHTML = "";
  refs.today.appendChild(buildBudgetBanner());
  populateTasksInto(refs.today, "daily");
}

function renderFocusTab() {
  const root = refs.focus;
  root.innerHTML = "";

  const ref = new Date();
  const tk = formatDate(ref);
  const sched = computeBudgetSchedule(state, ref);
  const dailyAll = state.tasks.filter((t) => t.horizon === "daily").sort(sortTasksForFocus);
  const weeklyDue = sched.weeklyDueTasks;
  const monthlyDue = sched.monthlyDueTasks;
  const combined = [...dailyAll, ...weeklyDue, ...monthlyDue];

  const dailyIncomplete = dailyAll.filter((t) => !isComplete(t, tk)).reduce((sum, t) => sum + suggestEstimate(t), 0);
  const weeklyPlannedSum = [...sched.plannedTodayWeekly.values()].reduce((a, b) => a + b, 0);
  const monthlyPlannedSum = [...sched.plannedTodayMonthly.values()].reduce((a, b) => a + b, 0);
  const incompleteEst = dailyIncomplete + weeklyPlannedSum + monthlyPlannedSum;

  root.appendChild(
    buildBudgetBanner({
      plannedIncompleteMinutes: incompleteEst,
      plannedRowLabel: "Incomplete Focus list (est.)"
    })
  );

  const intro = document.createElement("p");
  intro.className = "focus-intro";
  intro.textContent =
    `Focus uses your daily project budget (${sched.budgetPerDay} min): after reserving ~${sched.dailyLoad} min for incomplete daily tasks today, up to ${sched.packBudget} min per day is packed for weekly (through Sunday) then monthly work (through month end, extending if needed). Tasks with “1 of 2”, “2 of 3”, etc. stay in order—later steps stay out of the plan until earlier parts are done for the period. Check off weekly or monthly when finished for the week or month.`;
  root.appendChild(intro);

  if (sched.overflowWeekly || sched.overflowMonthly) {
    const warn = document.createElement("p");
    warn.className = "focus-section-desc schedule-overflow";
    warn.textContent =
      "Heads up: some work could not fit inside the per-day cap before the week/month boundary, so the last day shows a spillover block on the Schedule tab. Raise the daily budget or trim estimates.";
    root.appendChild(warn);
  }

  const totalEst = incompleteEst;

  const summary = document.createElement("p");
  summary.className = "focus-summary";
  summary.textContent = `${combined.length} tasks today • ~${totalEst} min planned for today (before calendar adjustments above)`;
  root.appendChild(summary);

  const weeklyPlanMap = sched.plannedTodayWeekly;
  const monthlyPlanMap = sched.plannedTodayMonthly;

  root.appendChild(buildFocusSection("Daily", "Every daily task for today.", dailyAll, tk, "Daily", null));
  root.appendChild(
    buildFocusSection(
      "Weekly (planned today)",
      weeklyDue.length
        ? "Minutes below are today’s slice of this week’s estimates, spread by your budget through Sunday."
        : "No weekly minutes scheduled for today — either this week’s work is done, nothing is eligible yet (series order), or the remaining budget is zero after dailies.",
      weeklyDue,
      tk,
      "Weekly — today’s plan",
      weeklyPlanMap
    )
  );
  root.appendChild(
    buildFocusSection(
      "Monthly (planned today)",
      monthlyDue.length
        ? "Minutes below are today’s slice of this month’s estimates, packed after weekly use on shared days."
        : "No monthly minutes scheduled for today — either monthly work is complete, nothing is eligible yet, or the remaining budget is zero after dailies and weekly slices.",
      monthlyDue,
      tk,
      "Monthly — today’s plan",
      monthlyPlanMap
    )
  );
}

function sortTasksForFocus(a, b) {
  const bc = (a.bucket || "").localeCompare(b.bucket || "");
  if (bc !== 0) return bc;
  return a.title.localeCompare(b.title) || a.id.localeCompare(b.id);
}

function buildFocusSection(title, description, tasks, tk, metaPrefix = "", plannedMap = null) {
  const section = document.createElement("section");
  section.className = "focus-section";
  const h = document.createElement("h3");
  h.className = "focus-section-title";
  h.textContent = title;
  section.appendChild(h);
  const desc = document.createElement("p");
  desc.className = "focus-section-desc";
  desc.textContent = description;
  section.appendChild(desc);

  if (!tasks.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Nothing in this section.";
    section.appendChild(empty);
    return section;
  }

  const list = document.createElement("div");
  list.className = "task-list";
  tasks.forEach((task) => {
    const raw = plannedMap && typeof plannedMap.get === "function" ? plannedMap.get(task.id) : null;
    const planned = typeof raw === "number" && raw > 0 ? raw : null;
    appendTaskRow(list, task, tk, metaPrefix, planned);
  });
  section.appendChild(list);
  return section;
}

function parseDateKey(key) {
  const m = String(key).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return new Date(NaN);
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function getIsoWeekBounds(ref) {
  const d = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
  const day = d.getDay();
  const offsetToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(d);
  monday.setDate(d.getDate() + offsetToMonday);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { monday, sunday };
}

function getCalendarMonthBounds(ref) {
  const y = ref.getFullYear();
  const mo = ref.getMonth();
  const start = new Date(y, mo, 1);
  const end = new Date(y, mo + 1, 0);
  return { start, end };
}

function isDateKeyInRange(key, rangeStart, rangeEnd) {
  const dt = parseDateKey(key);
  if (Number.isNaN(dt.getTime())) return false;
  const s = new Date(rangeStart.getFullYear(), rangeStart.getMonth(), rangeStart.getDate()).getTime();
  const e = new Date(rangeEnd.getFullYear(), rangeEnd.getMonth(), rangeEnd.getDate(), 23, 59, 59, 999).getTime();
  const t = dt.getTime();
  return t >= s && t <= e;
}

function isCompleteThisWeek(task) {
  const { monday, sunday } = getIsoWeekBounds(new Date());
  const comp = task.completions || {};
  for (const k of Object.keys(comp)) {
    if (!comp[k]) continue;
    if (isDateKeyInRange(k, monday, sunday)) return true;
  }
  return false;
}

function isCompleteThisMonth(task) {
  const { start, end } = getCalendarMonthBounds(new Date());
  const comp = task.completions || {};
  for (const k of Object.keys(comp)) {
    if (!comp[k]) continue;
    if (isDateKeyInRange(k, start, end)) return true;
  }
  return false;
}

function isHorizonDoneForDisplay(task, tk) {
  if (task.horizon === "daily") return isComplete(task, tk);
  if (task.horizon === "weekly") return isCompleteThisWeek(task);
  if (task.horizon === "monthly") return isCompleteThisMonth(task);
  return false;
}

function clearCompletionsInCurrentWeek(taskId) {
  const idx = state.tasks.findIndex((t) => t.id === taskId);
  if (idx === -1) return;
  const task = state.tasks[idx];
  const { monday, sunday } = getIsoWeekBounds(new Date());
  const comp = { ...(task.completions || {}) };
  for (const k of Object.keys(comp)) {
    if (isDateKeyInRange(k, monday, sunday)) delete comp[k];
  }
  state.tasks[idx] = { ...task, completions: comp };
  saveState();
  render();
}

function clearCompletionsInCurrentMonth(taskId) {
  const idx = state.tasks.findIndex((t) => t.id === taskId);
  if (idx === -1) return;
  const task = state.tasks[idx];
  const { start, end } = getCalendarMonthBounds(new Date());
  const comp = { ...(task.completions || {}) };
  for (const k of Object.keys(comp)) {
    if (isDateKeyInRange(k, start, end)) delete comp[k];
  }
  state.tasks[idx] = { ...task, completions: comp };
  saveState();
  render();
}

function onHorizonCheckboxChange(task, tk, checked) {
  if (task.horizon === "daily") {
    setComplete(task.id, tk, checked);
    return;
  }
  if (task.horizon === "weekly") {
    if (checked) setComplete(task.id, tk, true);
    else clearCompletionsInCurrentWeek(task.id);
    return;
  }
  if (task.horizon === "monthly") {
    if (checked) setComplete(task.id, tk, true);
    else clearCompletionsInCurrentMonth(task.id);
  }
}

function parseSeriesStep(title) {
  const m = String(title).match(/^(.+?)\s(\d+)\s+of\s+(\d+)\b/);
  if (!m) return null;
  const part = Number(m[2]);
  const total = Number(m[3]);
  if (!Number.isFinite(part) || !Number.isFinite(total) || total < 2 || part < 1 || part > total) return null;
  return { prefix: m[1].trim(), part, total };
}

function seriesGroupKey(task, parsed) {
  return `${task.horizon}|${task.bucket || ""}|${parsed.prefix}|${parsed.total}`;
}

function areEarlierSeriesPartsComplete(task) {
  const parsed = parseSeriesStep(task.title);
  if (!parsed) return true;
  const gk = seriesGroupKey(task, parsed);
  for (const s of state.tasks) {
    if (s.horizon !== task.horizon) continue;
    const sp = parseSeriesStep(s.title);
    if (!sp || seriesGroupKey(s, sp) !== gk) continue;
    if (sp.part >= parsed.part) continue;
    if (task.horizon === "weekly") {
      if (!isCompleteThisWeek(s)) return false;
    } else if (task.horizon === "monthly") {
      if (!isCompleteThisMonth(s)) return false;
    } else if (task.horizon === "daily") {
      if (!isComplete(s, getTodayKey())) return false;
    }
  }
  return true;
}

function earliestIncompleteInSeries(task) {
  const parsed = parseSeriesStep(task.title);
  if (!parsed) return null;
  const gk = seriesGroupKey(task, parsed);
  let best = null;
  let bestPart = Infinity;
  for (const t of state.tasks) {
    if (t.horizon !== task.horizon) continue;
    const p = parseSeriesStep(t.title);
    if (!p || seriesGroupKey(t, p) !== gk) continue;
    let done = false;
    if (task.horizon === "weekly") done = isCompleteThisWeek(t);
    else if (task.horizon === "monthly") done = isCompleteThisMonth(t);
    else if (task.horizon === "daily") done = isComplete(t, getTodayKey());
    else done = false;
    if (done) continue;
    if (p.part < bestPart) {
      bestPart = p.part;
      best = t;
    }
  }
  return best;
}

function buildDateKeyRange(startDate, endDate) {
  const out = [];
  const cur = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
  const end = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()).getTime();
  while (cur.getTime() <= end) {
    out.push(formatDate(cur));
    cur.setDate(cur.getDate() + 1);
  }
  return out;
}

function addCalendarDaysLocal(d, n) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() + n);
  return x;
}

/** Greedy pack tasks onto consecutive calendar day keys until remaining estimates hit 0. */
function packTasksOntoDays(tasks, dayKeys, budgetPerDay, usageSeed = {}) {
  const usage = { ...usageSeed };
  const segments = [];
  const remain = tasks.map((t) => ({ task: t, rem: Math.max(0, suggestEstimate(t)) }));
  let overflow = false;
  let di = 0;
  let guard = 0;
  const totalRem = () => remain.reduce((s, r) => s + r.rem, 0);
  const maxGuard = Math.max(20000, totalRem() * Math.max(dayKeys.length, 1) + 500);

  const firstWithRem = () => remain.find((r) => r.rem > 0);

  while (firstWithRem()) {
    if (di >= dayKeys.length) {
      overflow = true;
      const dk = dayKeys[dayKeys.length - 1];
      const cur = firstWithRem();
      const chunk = cur.rem;
      segments.push({ task: cur.task, dateKey: dk, minutes: chunk });
      usage[dk] = (usage[dk] || 0) + chunk;
      cur.rem = 0;
      continue;
    }
    const dk = dayKeys[di];
    const used = usage[dk] || 0;
    const cap = Math.max(0, budgetPerDay - used);
    if (cap <= 0) {
      di += 1;
      continue;
    }
    const cur = firstWithRem();
    const chunk = Math.min(cur.rem, cap);
    segments.push({ task: cur.task, dateKey: dk, minutes: chunk });
    usage[dk] = used + chunk;
    cur.rem -= chunk;
    if ((usage[dk] || 0) >= budgetPerDay) di += 1;
    guard += 1;
    if (guard > maxGuard) {
      overflow = true;
      break;
    }
  }
  return { segments, usage, overflow };
}

/**
 * Pack weekly work (today→Sunday) then monthly (today→month end, extended if needed) into
 * (budget − incomplete daily estimates today) minutes per day. Drives Focus and the Schedule chart.
 */
function computeBudgetSchedule(state, ref = new Date()) {
  const todayKey = formatDate(ref);
  const Buser = Math.max(5, Number(state.settings.dailyBudgetMinutes) || 240);

  const dailyAll = state.tasks.filter((t) => t.horizon === "daily");
  const dailyIncomplete = dailyAll.filter((t) => !isComplete(t, todayKey));
  const dailyLoad = dailyIncomplete.reduce((sum, t) => sum + suggestEstimate(t), 0);
  const packBudget = Math.max(5, Buser - dailyLoad);

  const weeklyEligible = state.tasks
    .filter((t) => t.horizon === "weekly" && !isCompleteThisWeek(t))
    .sort(sortTasksForFocus)
    .filter((t) => areEarlierSeriesPartsComplete(t));

  const monthlyEligible = state.tasks
    .filter((t) => t.horizon === "monthly" && !isCompleteThisMonth(t))
    .sort(sortTasksForFocus)
    .filter((t) => areEarlierSeriesPartsComplete(t));

  const today = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
  const { monday, sunday } = getIsoWeekBounds(ref);
  const { end: monthEnd } = getCalendarMonthBounds(ref);
  const monday0 = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate());
  const sunday0 = new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate());
  const weekStart = today.getTime() > monday0.getTime() ? today : monday0;
  const weekDayKeys = buildDateKeyRange(weekStart, sunday0);

  const totalMonthlyMin = monthlyEligible.reduce((s, t) => s + suggestEstimate(t), 0);
  const monthFirst = buildDateKeyRange(today, monthEnd);
  const extraDays =
    totalMonthlyMin > 0 ? Math.max(0, Math.ceil(totalMonthlyMin / packBudget) - monthFirst.length) : 0;
  let cursorEnd = new Date(monthEnd.getFullYear(), monthEnd.getMonth(), monthEnd.getDate());
  const monthDayKeys = [...monthFirst];
  for (let i = 0; i < extraDays; i += 1) {
    cursorEnd = addCalendarDaysLocal(cursorEnd, 1);
    monthDayKeys.push(formatDate(cursorEnd));
  }

  const weeklyPack = packTasksOntoDays(weeklyEligible, weekDayKeys, packBudget, {});
  const monthlyPack = packTasksOntoDays(monthlyEligible, monthDayKeys, packBudget, { ...weeklyPack.usage });

  const chartKeySet = new Set([...weekDayKeys, ...monthDayKeys]);
  for (const s of [...weeklyPack.segments, ...monthlyPack.segments]) chartKeySet.add(s.dateKey);
  chartKeySet.add(todayKey);
  const chartDayKeys = [...chartKeySet].sort();

  const plannedTodayWeekly = new Map();
  const plannedTodayMonthly = new Map();
  for (const s of weeklyPack.segments) {
    if (s.dateKey !== todayKey) continue;
    plannedTodayWeekly.set(s.task.id, (plannedTodayWeekly.get(s.task.id) || 0) + s.minutes);
  }
  for (const s of monthlyPack.segments) {
    if (s.dateKey !== todayKey) continue;
    plannedTodayMonthly.set(s.task.id, (plannedTodayMonthly.get(s.task.id) || 0) + s.minutes);
  }

  const weeklyDueTasks = weeklyEligible.filter((t) => (plannedTodayWeekly.get(t.id) || 0) > 0);
  const monthlyDueTasks = monthlyEligible.filter((t) => (plannedTodayMonthly.get(t.id) || 0) > 0);

  return {
    budgetPerDay: Buser,
    packBudget,
    dailyLoad,
    todayKey,
    chartDayKeys,
    weeklyPack,
    monthlyPack,
    weeklyDueTasks,
    monthlyDueTasks,
    plannedTodayWeekly,
    plannedTodayMonthly,
    overflowWeekly: weeklyPack.overflow,
    overflowMonthly: monthlyPack.overflow
  };
}

function appendTaskRow(list, task, tk, metaPrefix = "", plannedMinutesToday = null) {
  const node = refs.template.content.firstElementChild.cloneNode(true);
  const checked = isHorizonDoneForDisplay(task, tk);
  node.querySelector(".task-complete").checked = checked;
  node.querySelector(".task-title").textContent = task.title;
  const metaBase = `${task.bucket} • Suggested: ${suggestEstimate(task)} min${
    plannedMinutesToday != null && plannedMinutesToday > 0 ? ` • Today’s plan: ${plannedMinutesToday}m` : ""
  }`;
  node.querySelector(".task-meta").textContent = metaPrefix ? `${metaPrefix} • ${metaBase}` : metaBase;

  const est = node.querySelector(".task-estimate");
  const act = node.querySelector(".task-actual");
  est.value = task.estimate;
  act.value = task.actual ?? "";

  node.querySelector(".task-complete").addEventListener("change", (e) => {
    onHorizonCheckboxChange(task, tk, e.target.checked);
  });

  est.addEventListener("change", () => {
    updateTask(task.id, { estimate: Number(est.value) });
    render();
  });

  act.addEventListener("change", () => {
    const value = Number(act.value);
    const actual = Number.isFinite(value) && value > 0 ? value : null;
    updateTask(task.id, { actual });
    if (actual) {
      state.estimateHistory.push({
        taskId: task.id,
        estimate: task.estimate,
        actual,
        date: tk
      });
    }
    saveState();
    render();
  });

  node.querySelector(".delete-task").addEventListener("click", () => {
    state.tasks = state.tasks.filter((t) => t.id !== task.id);
    saveState();
    render();
  });

  list.appendChild(node);
}

function populateTasksInto(parent, horizon) {
  const tk = getTodayKey();
  const tasks = state.tasks.filter((task) => task.horizon === horizon);
  if (!tasks.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = `No ${horizon} tasks yet.`;
    parent.appendChild(empty);
    return;
  }

  const list = document.createElement("div");
  list.className = "task-list";
  tasks.forEach((task) => {
    const prefix =
      horizon === "weekly" ? "Weekly — done when finished this week" : horizon === "monthly" ? "Monthly — done when finished this month" : "";
    appendTaskRow(list, task, tk, prefix);
  });

  parent.appendChild(list);
}

function renderTabs() {
  refs.tabs.forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === state.activeTab));
  document.querySelectorAll(".tab-content").forEach((el) => {
    el.classList.toggle("active", el.id === `tab-${state.activeTab}`);
  });
}

function renderTaskPanel(root, horizon) {
  root.innerHTML = "";
  populateTasksInto(root, horizon);
}

function renderTimeline() {
  const sched = computeBudgetSchedule(state, new Date());
  const tk = sched.todayKey;
  const keys = sched.chartDayKeys;
  if (!keys.length) {
    refs.timeline.innerHTML = `<p class="empty-state">Add tasks to see a budget-based schedule.</p>`;
    return;
  }

  const segByTaskDay = new Map();
  const pushSeg = (s) => {
    const k = `${s.task.id}|${s.dateKey}`;
    segByTaskDay.set(k, (segByTaskDay.get(k) || 0) + s.minutes);
  };
  for (const s of sched.weeklyPack.segments) pushSeg(s);
  for (const s of sched.monthlyPack.segments) pushSeg(s);

  const taskRows = [];
  const seen = new Set();
  for (const s of [...sched.weeklyPack.segments, ...sched.monthlyPack.segments]) {
    if (seen.has(s.task.id)) continue;
    seen.add(s.task.id);
    taskRows.push(s.task);
  }
  taskRows.sort(sortTasksForFocus);

  const wrap = document.createElement("div");
  wrap.className = "gantt-wrap";

  const legend = document.createElement("p");
  legend.className = "schedule-legend";
  legend.textContent = `Each column is one day. Bar height is share of your ${sched.budgetPerDay} min/day budget (after ~${sched.dailyLoad} min reserved for incomplete dailies today → ${sched.packBudget} min/day for weekly + monthly packing). Blue = weekly, violet = monthly.`;
  wrap.appendChild(legend);

  if (sched.overflowWeekly || sched.overflowMonthly) {
    const ow = document.createElement("p");
    ow.className = "schedule-overflow";
    ow.textContent =
      "Some work spills past the per-day cap before the week/month window ends — increase the daily budget or reduce estimates.";
    wrap.appendChild(ow);
  }

  const gantt = document.createElement("div");
  gantt.className = "gantt-calendar";
  gantt.style.gridTemplateColumns = `minmax(160px, 1.1fr) repeat(${keys.length}, minmax(36px, 1fr))`;

  const corner = document.createElement("div");
  corner.className = "gantt-cal-cell gantt-cal-header";
  corner.textContent = "Task / day";
  gantt.appendChild(corner);
  for (const dk of keys) {
    const h = document.createElement("div");
    h.className = `gantt-cal-cell gantt-cal-header${dk === tk ? " gantt-cal-today" : ""}`;
    const dt = parseDateKey(dk);
    const wd = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][dt.getDay()];
    h.textContent = `${wd} ${dt.getMonth() + 1}/${dt.getDate()}`;
    gantt.appendChild(h);
  }

  const dailyAll = state.tasks.filter((t) => t.horizon === "daily");
  const dailyLoad = dailyAll.filter((t) => !isComplete(t, tk)).reduce((s, t) => s + suggestEstimate(t), 0);
  const dailyLabel = document.createElement("div");
  dailyLabel.className = "gantt-cal-cell gantt-cal-taskname";
  dailyLabel.textContent = "Daily checklist (incomplete)";
  gantt.appendChild(dailyLabel);
  for (const dk of keys) {
    const c = document.createElement("div");
    c.className = `gantt-cal-cell gantt-cal-body${dk === tk ? " gantt-cal-today" : ""}`;
    const m = dailyLoad;
    const pct = Math.min(100, Math.round((m / sched.budgetPerDay) * 100));
    const bar = document.createElement("div");
    bar.className = "gantt-block gantt-block-daily";
    bar.style.height = `${pct}%`;
    bar.title = `${m} min`;
    c.appendChild(bar);
    gantt.appendChild(c);
  }

  for (const task of taskRows) {
    const name = document.createElement("div");
    name.className = `gantt-cal-cell gantt-cal-taskname${isHorizonDoneForDisplay(task, tk) ? " gantt-cal-done" : ""}`;
    name.textContent = task.title;
    gantt.appendChild(name);
    for (const dk of keys) {
      const cell = document.createElement("div");
      cell.className = `gantt-cal-cell gantt-cal-body${dk === tk ? " gantt-cal-today" : ""}`;
      const minutes = segByTaskDay.get(`${task.id}|${dk}`) || 0;
      if (minutes > 0) {
        const pct = Math.min(100, Math.round((minutes / sched.budgetPerDay) * 100));
        const bar = document.createElement("div");
        bar.className = `gantt-block ${task.horizon === "weekly" ? "gantt-block-weekly" : "gantt-block-monthly"}`;
        bar.style.height = `${pct}%`;
        bar.title = `${minutes} min`;
        cell.appendChild(bar);
      }
      gantt.appendChild(cell);
    }
  }

  wrap.appendChild(gantt);
  refs.timeline.innerHTML = "";
  refs.timeline.appendChild(wrap);
}

function renderStats() {
  const tk = getTodayKey();
  const daily = state.tasks.filter((t) => t.horizon === "daily");
  const weekly = state.tasks.filter((t) => t.horizon === "weekly");
  const monthly = state.tasks.filter((t) => t.horizon === "monthly");

  const doneDaily = daily.filter((t) => isComplete(t, tk)).length;
  const doneWeekly = weekly.filter((t) => isCompleteThisWeek(t)).length;
  const doneMonthly = monthly.filter((t) => isCompleteThisMonth(t)).length;

  refs.stats.innerHTML = `
    <div class="stats-grid">
      <div class="stat"><small>Today done</small><strong>${doneDaily}/${daily.length}</strong></div>
      <div class="stat"><small>Week items done</small><strong>${doneWeekly}/${weekly.length}</strong></div>
      <div class="stat"><small>Month items done</small><strong>${doneMonthly}/${monthly.length}</strong></div>
      <div class="stat"><small>Avg accuracy</small><strong>${calcAccuracy()}%</strong></div>
    </div>
  `;
}

function updateTask(taskId, updates) {
  const index = state.tasks.findIndex((t) => t.id === taskId);
  if (index === -1) return;
  state.tasks[index] = { ...state.tasks[index], ...updates };
  saveState();
}

function setComplete(taskId, dateKey, done) {
  const index = state.tasks.findIndex((t) => t.id === taskId);
  if (index === -1) return;
  const completions = { ...(state.tasks[index].completions || {}) };
  completions[dateKey] = done;
  state.tasks[index] = { ...state.tasks[index], completions };
  saveState();
  render();
}

function isComplete(task, dateKey) {
  return !!(task.completions && task.completions[dateKey]);
}

function suggestEstimate(task) {
  const rows = state.estimateHistory.filter((h) => h.taskId === task.id && h.actual && h.estimate);
  if (!rows.length) return task.estimate;
  const avgRatio = rows.reduce((sum, row) => sum + row.actual / row.estimate, 0) / rows.length;
  return Math.max(5, Math.round((task.estimate * avgRatio) / 5) * 5);
}

function calcAccuracy() {
  const rows = state.estimateHistory.filter((h) => h.actual && h.estimate);
  if (!rows.length) return 100;
  const ratios = rows.map((r) => Math.min(r.actual, r.estimate) / Math.max(r.actual, r.estimate));
  const avg = ratios.reduce((sum, n) => sum + n, 0) / ratios.length;
  return Math.round(avg * 100);
}

function calcStreak() {
  const dailyTasks = state.tasks.filter((t) => t.horizon === "daily");
  if (!dailyTasks.length) return 0;
  let streak = 0;
  let cursor = new Date();
  while (true) {
    const key = formatDate(cursor);
    const doneAll = dailyTasks.every((task) => task.completions && task.completions[key]);
    if (!doneAll) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function parseClockToMinutes(value) {
  const m = String(value || "").trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return 9 * 60;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return 9 * 60;
  return h * 60 + min;
}

function getClipBoundsForToday(settings) {
  const day = new Date();
  day.setHours(0, 0, 0, 0);
  const dayStart = day.getTime();
  const dayEnd = dayStart + 24 * 60 * 60 * 1000;
  if (!settings.clipBusyToWorkWindow) {
    return { clipStart: dayStart, clipEnd: dayEnd };
  }
  const startMin = parseClockToMinutes(settings.workWindowStart);
  let endMin = parseClockToMinutes(settings.workWindowEnd);
  if (endMin <= startMin) endMin = startMin + 60;
  return {
    clipStart: dayStart + startMin * 60 * 1000,
    clipEnd: dayStart + endMin * 60 * 1000
  };
}

function parseAllDayLocal(dateStr) {
  const parts = String(dateStr).split("-").map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]).getTime();
}

function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const out = [sorted[0].slice()];
  for (let i = 1; i < sorted.length; i++) {
    const cur = sorted[i];
    const last = out[out.length - 1];
    if (cur[0] <= last[1]) last[1] = Math.max(last[1], cur[1]);
    else out.push(cur.slice());
  }
  return out;
}

function sumMergedMinutes(merged) {
  return merged.reduce((sum, pair) => sum + (pair[1] - pair[0]) / 60000, 0);
}

function intervalsFromCalendarEvents(items, clipStart, clipEnd) {
  const intervals = [];
  for (const ev of items || []) {
    if (ev.status === "cancelled") continue;
    if (ev.transparency === "transparent") continue;

    let startMs;
    let endMs;

    if (ev.start?.dateTime && ev.end?.dateTime) {
      startMs = new Date(ev.start.dateTime).getTime();
      endMs = new Date(ev.end.dateTime).getTime();
    } else if (ev.start?.date) {
      startMs = parseAllDayLocal(ev.start.date);
      endMs = ev.end?.date ? parseAllDayLocal(ev.end.date) : startMs + 24 * 60 * 60 * 1000;
    } else {
      continue;
    }

    const a = Math.max(startMs, clipStart);
    const b = Math.min(endMs, clipEnd);
    if (b > a) intervals.push([a, b]);
  }

  return mergeIntervals(intervals);
}

async function fetchCalendarBusyMinutes() {
  const token = state.settings.googleAccessToken;
  const exp = state.settings.googleExpiresAt;
  if (!token || !exp || Date.now() >= exp - 30_000) {
    return { minutes: null, error: "Sign in to Google Calendar again (token missing or expired)." };
  }

  const day = new Date();
  day.setHours(0, 0, 0, 0);
  const timeMin = day.toISOString();
  const dayEnd = new Date(day.getTime() + 24 * 60 * 60 * 1000);
  const timeMax = dayEnd.toISOString();
  const params = new URLSearchParams({
    timeMin,
    timeMax,
    singleEvents: "true",
    orderBy: "startTime",
    maxResults: "250"
  });

  const res = await fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events?${params}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = payload.error?.message || res.statusText || "Calendar request failed";
    return { minutes: null, error: msg };
  }

  const { clipStart, clipEnd } = getClipBoundsForToday(state.settings);
  const merged = intervalsFromCalendarEvents(payload.items || [], clipStart, clipEnd);
  const minutes = Math.round(sumMergedMinutes(merged));
  return { minutes, error: null };
}

async function syncCalendarBusy() {
  if (!state.settings.googleAccessToken) {
    calendarSnapshot = { busyMinutes: null, fetchedAt: null, error: null };
    return;
  }
  try {
    const { minutes, error } = await fetchCalendarBusyMinutes();
    calendarSnapshot = {
      busyMinutes: error ? null : minutes,
      fetchedAt: Date.now(),
      error
    };
  } catch (e) {
    calendarSnapshot = {
      busyMinutes: null,
      fetchedAt: Date.now(),
      error: e instanceof Error ? e.message : "Calendar sync failed"
    };
  }
}

function maybeRefreshCalendarAfterLoad() {
  const token = state.settings.googleAccessToken;
  const exp = state.settings.googleExpiresAt;
  if (!token || !exp || Date.now() >= exp - 60_000) return;
  syncCalendarBusy().then(() => render());
}

function effectiveFocusMinutes() {
  const budget = Number(state.settings.dailyBudgetMinutes) || 0;
  const busyKnown = calendarSnapshot.busyMinutes != null && !calendarSnapshot.error;
  if (!busyKnown) return budget;
  const busy = calendarSnapshot.busyMinutes ?? 0;
  return Math.max(0, Math.round(budget - busy));
}

function incompleteDailyEstimateMinutes() {
  const tk = getTodayKey();
  return state.tasks
    .filter((t) => t.horizon === "daily" && !isComplete(t, tk))
    .reduce((sum, t) => sum + suggestEstimate(t), 0);
}

function buildBudgetBanner(opts = {}) {
  const el = document.createElement("div");
  el.className = "budget-banner";

  const s = state.settings;
  const budget = Number(s.dailyBudgetMinutes) || 0;
  const busy = calendarSnapshot.busyMinutes;
  const eff = effectiveFocusMinutes();
  const plannedIncomplete =
    typeof opts.plannedIncompleteMinutes === "number"
      ? opts.plannedIncompleteMinutes
      : incompleteDailyEstimateMinutes();
  const plannedRowLabel = opts.plannedRowLabel ?? "Incomplete daily (est.)";

  let calendarLine = "Calendar: not connected — enable sync in Settings to subtract busy time.";
  if (calendarSnapshot.error && busy == null) {
    calendarLine = `Calendar: ${calendarSnapshot.error}`;
  } else if (busy != null) {
    const winNote = s.clipBusyToWorkWindow
      ? `within ${s.workWindowStart}–${s.workWindowEnd}`
      : "full local day";
    calendarLine = `Calendar busy today (${winNote}): ${busy} min merged`;
  }

  const status =
    opts.fitStatusMessage ??
    (plannedIncomplete <= eff
      ? "planned workload fits effective budget."
      : `planned incomplete tasks (~${plannedIncomplete} min) exceed effective budget (${eff} min) — trim or reschedule.`);

  el.innerHTML = `
    <div class="budget-row">
      <div><small>Daily project budget</small><strong>${budget} min</strong></div>
      <div><small>Effective focus today</small><strong>${eff} min</strong>${busy == null && !calendarSnapshot.error ? " <span class=\"budget-note\">(no calendar data yet)</span>" : ""}</div>
      <div><small>${plannedRowLabel}</small><strong>${plannedIncomplete} min</strong></div>
    </div>
    <p class="budget-meta">${calendarLine}</p>
    <p class="budget-meta">${status}</p>
    <button type="button" class="btn-secondary refresh-cal-inline">Refresh calendar</button>
  `;

  el.querySelector(".refresh-cal-inline").addEventListener("click", () => {
    syncCalendarBusy().then(() => render());
  });

  return el;
}

function renderSettingsTab() {
  const root = refs.settings;
  const s = state.settings;
  root.innerHTML = `
    <div class="settings-grid">
      <div class="settings-block">
        <h3>Daily time budget</h3>
        <p class="settings-help">How many minutes per day you intend to spend on this project. Google Calendar busy time (below) is subtracted when synced.</p>
        <label>
          Minutes per day
          <input type="number" id="settingBudget" min="15" step="15" value="${s.dailyBudgetMinutes}" />
        </label>
      </div>
      <div class="settings-block">
        <h3>Where calendar busy time counts</h3>
        <label class="inline-check">
          <input type="checkbox" id="settingClipWindow" ${s.clipBusyToWorkWindow ? "checked" : ""} />
          Only count events overlapping my work window (recommended)
        </label>
        <label>
          Window start (local)
          <input type="text" id="settingWinStart" value="${escapeHtml(s.workWindowStart)}" placeholder="09:00" />
        </label>
        <label>
          Window end (local)
          <input type="text" id="settingWinEnd" value="${escapeHtml(s.workWindowEnd)}" placeholder="18:00" />
        </label>
      </div>
      <div class="settings-block">
        <h3>Google Calendar sync</h3>
        <p class="settings-help">Uses read-only access to your primary calendar. Open this app from an <strong>http(s) origin</strong> (e.g. serve the folder with <code>python3 -m http.server 8080</code>); <code>file://</code> URLs are blocked by Google OAuth. Create an OAuth <strong>Web application</strong> client in <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer">Google Cloud Console</a>, enable the Google Calendar API for that project, add the same origin under Authorized JavaScript origins, then paste the Client ID below.</p>
        <label>
          OAuth Client ID
          <input type="text" id="settingClientId" value="${escapeHtml(s.googleClientId)}" placeholder="xxxxx.apps.googleusercontent.com" autocomplete="off" />
        </label>
        <div class="settings-actions">
          <button type="button" id="btnGoogleConnect">Connect Google Calendar</button>
          <button type="button" id="btnGoogleDisconnect" class="btn-secondary">Disconnect</button>
          <button type="button" id="btnCalendarRefresh" class="btn-secondary">Refresh busy time</button>
        </div>
        <p id="calendarStatusLine" class="settings-status"></p>
      </div>
    </div>
  `;

  const statusEl = root.querySelector("#calendarStatusLine");
  if (calendarSnapshot.fetchedAt && calendarSnapshot.busyMinutes != null) {
    statusEl.textContent = `Last sync: ${new Date(calendarSnapshot.fetchedAt).toLocaleString()} — busy today: ${calendarSnapshot.busyMinutes} min`;
  } else if (calendarSnapshot.error) {
    statusEl.textContent = calendarSnapshot.error;
  }

  root.querySelector("#settingBudget").addEventListener("change", (e) => {
    state.settings.dailyBudgetMinutes = Math.max(15, Number(e.target.value) || 240);
    saveState();
    render();
  });

  root.querySelector("#settingClipWindow").addEventListener("change", (e) => {
    state.settings.clipBusyToWorkWindow = e.target.checked;
    saveState();
    syncCalendarBusy().then(() => render());
  });

  ["#settingWinStart", "#settingWinEnd"].forEach((sel) => {
    root.querySelector(sel).addEventListener("change", (e) => {
      const key = sel === "#settingWinStart" ? "workWindowStart" : "workWindowEnd";
      state.settings[key] = e.target.value.trim() || (key === "workWindowStart" ? "09:00" : "18:00");
      saveState();
      syncCalendarBusy().then(() => render());
    });
  });

  root.querySelector("#settingClientId").addEventListener("change", (e) => {
    state.settings.googleClientId = e.target.value.trim();
    saveState();
  });

  root.querySelector("#btnGoogleConnect").addEventListener("click", () => requestGoogleAccess());
  root.querySelector("#btnGoogleDisconnect").addEventListener("click", () => {
    state.settings.googleAccessToken = null;
    state.settings.googleExpiresAt = null;
    calendarSnapshot = { busyMinutes: null, fetchedAt: null, error: null };
    saveState();
    render();
  });
  root.querySelector("#btnCalendarRefresh").addEventListener("click", () => {
    syncCalendarBusy().then(() => render());
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
}

function waitForGoogleIdentity(callback, attempts = 40) {
  if (window.google?.accounts?.oauth2) {
    callback();
    return;
  }
  if (attempts <= 0) {
    window.alert("Google sign-in script did not load. Check your network, disable blockers, and reload.");
    return;
  }
  setTimeout(() => waitForGoogleIdentity(callback, attempts - 1), 100);
}

function requestGoogleAccess() {
  const clientId = state.settings.googleClientId?.trim();
  if (!clientId) {
    window.alert("Paste your OAuth Client ID in Settings first.");
    return;
  }
  waitForGoogleIdentity(() => {
    try {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: "https://www.googleapis.com/auth/calendar.readonly",
        callback: (resp) => {
          if (resp.error) {
            calendarSnapshot = {
              busyMinutes: null,
              fetchedAt: Date.now(),
              error: resp.error_description || resp.error
            };
            render();
            return;
          }
          state.settings.googleAccessToken = resp.access_token;
          state.settings.googleExpiresAt = Date.now() + (resp.expires_in || 3600) * 1000;
          saveState();
          syncCalendarBusy().then(() => render());
        }
      });
      client.requestAccessToken({ prompt: "" });
    } catch (e) {
      calendarSnapshot = {
        busyMinutes: null,
        fetchedAt: Date.now(),
        error: e instanceof Error ? e.message : "Google sign-in failed"
      };
      render();
    }
  });
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
