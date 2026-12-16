import { useMemo } from "react";
import { Link } from "react-router-dom";
import curriculumData from "../../../data/curriculum.json";

const DEFAULT_COLORS = {
  "week-1-js": "#3b82f6",
  "week-2-core-concepts": "#6b7280",
  "week-3-hooks": "#10b981",
  "week-4-side-effects": "#06b6d4",
  "week-5-advanced-routing": "#f59e0b",
  "week-6-state-management": "#ef4444",
  "week-7-performance": "#111827",
  "week-8-testing": "#2563eb",
};

const toSlug = (text = "") =>
  text
    .toString()
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const getWeekStats = (week) => {
  const saved = localStorage.getItem(`progress_${week.id}`);
  const progressMap = saved ? JSON.parse(saved) : {};

  let total = 0;
  let completed = 0;

  week.days?.forEach((day) => {
    day.sections?.forEach((sec) => {
      sec.items?.forEach((item) => {
        total++;
        if (progressMap[`${day.dayNum}_${item.label}`]) {
          completed++;
        }
      });
    });
  });

  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { total, completed, percent };
};

const HomePage = () => {
  const weeks = curriculumData?.weeks ?? [];

  const { weekStatsMap, overallProgress } = useMemo(() => {
    let totalItems = 0;
    let completedItems = 0;
    const statsMap = {};

    weeks.forEach((week) => {
      const stats = getWeekStats(week);
      statsMap[week.id] = stats;
      totalItems += stats.total;
      completedItems += stats.completed;
    });

    const overall =
      totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
    return { weekStatsMap: statsMap, overallProgress: overall };
  }, [weeks]);

  return (
    <div className="home-wrapper">
      <section className="curriculum-hero">
        <h1>{curriculumData?.title}</h1>
        <p>{curriculumData?.subtitle}</p>
      </section>

      <section className="overall-progress-section">
        <div className="overall-progress-card">
          <div className="overall-bar-title">Overall Course Completion</div>
          <div className="overall-bar-track">
            <div
              className="overall-bar-fill"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
          <div className="overall-bar-subtitle">
            Tracked dynamically across all {weeks.length} specialized modules (
            {overallProgress}% complete)
          </div>
        </div>
      </section>

      <main className="modules-grid">
        {weeks.map((week) => {
          const { percent } = weekStatsMap[week.id] ?? { percent: 0 };
          const themeColor =
            week.badgeColor || DEFAULT_COLORS[week.id] || "#3b82f6";
          const weekNumber = week.id?.match(/\d+/)?.[0] ?? "1";
          const badgeLabel = week.badgeText || `Week ${weekNumber}`;
          const weekPath = `/${toSlug(week.title)}/${toSlug(badgeLabel)}`;

          return (
            <Link key={week.id} to={weekPath} className="module-card">
              <div className="card-top">
                <span
                  className="week-badge"
                  style={{ backgroundColor: themeColor }}
                >
                  {badgeLabel}
                </span>
                <h2 className="module-card-title">{week.title}</h2>
              </div>

              <div className="card-middle-progress">
                <div className="module-bar-track">
                  <div
                    className="module-bar-fill"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: themeColor,
                    }}
                  />
                </div>
              </div>

              <div className="card-bottom-row">
                <span className="ready-text">{percent}% ready</span>
                <span className="explore-link" style={{ color: themeColor }}>
                  Explore Module →
                </span>
              </div>
            </Link>
          );
        })}
      </main>
    </div>
  );
};

export default HomePage;