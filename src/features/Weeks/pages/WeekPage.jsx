import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import curriculumData from "../../../data/curriculum.json";
import { getDayCodeItems } from "../../../data/codeRegistry";
import ProgressPanel from "../components/ProgressPanel";
import SandboxModal from "../components/SandboxModal";
import { useWeekProgress } from "../../../hooks/useWeekProgress";

const toSlug = (text = "") =>
  text
    .toString()
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const AccordionItem = ({
  weekId,
  day,
  isExpanded,
  onToggle,
  completedItems,
  handleLabelClick,
}) => {
  const codingItems = getDayCodeItems(weekId, day.dayNum);
  const sections = [
    ...day.sections.filter((s) => s.title !== "Coding"),
    ...(codingItems.length > 0
      ? [{ title: "Coding", icon: "💻", items: codingItems }]
      : []),
  ];

  return (
    <div
      className={`day-accordion-card ${isExpanded ? "active-day-card" : ""}`}
    >
      <div
        className="accordion-trigger-row"
        onClick={() => onToggle(day.dayNum)}
      >
        <div className="trigger-left-label">
          <span className="day-badge-pill">{day.dayNum}</span>
          <span className="day-title-text">{day.dayTitle}</span>
        </div>

        <span className="chevron-icon" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </div>

      <div
        className={`accordion-content-panel-wrapper ${isExpanded ? "is-open" : ""}`}
      >
        <div className="accordion-content-inner">
          <div className="accordion-content-panel">
            {sections.map((section) => {
              const isCodeSection = section.title === "Coding";
              return (
                <div key={section.title} className="checklist-section-block">
                  <h4 className="section-label-header">
                    {section.icon} {section.title}
                  </h4>

                  <div className="checklist-items-stack">
                    {section.items.map((item) => {
                      const itemWithDay = { ...item, dayNum: day.dayNum };
                      const itemKey = `${day.dayNum}_${item.label}`;
                      const isChecked = !!completedItems[itemKey];
                      const canPopup = isCodeSection || !!item.answer;

                      return (
                        <label
                          key={item.label}
                          className={`checklist-item-row ${isChecked ? "checked-label" : ""} ${canPopup ? "has-popup-link" : ""} ${isCodeSection ? "code-item-row" : ""}`}
                          onClick={(e) =>
                            handleLabelClick(e, itemWithDay, isCodeSection)
                          }
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            disabled
                            onChange={() => {}}
                          />
                          <span className="custom-check-text">
                            {item.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const WeekPage = () => {
  const { topicSlug, weekSlug, dayId } = useParams();
  const navigate = useNavigate();

  const week = curriculumData?.weeks?.find((w) => {
    const weekNum = w.id?.match(/\d+/)?.[0] ?? "1";
    const badgeLabel = w.badgeText || `Week ${weekNum}`;
    return (
      toSlug(w.title) === topicSlug?.toLowerCase() &&
      toSlug(badgeLabel) === weekSlug?.toLowerCase()
    );
  });

  const weekId = week?.id;
  const { completedItems, progressPercentage, markComplete, resetProgress } =
    useWeekProgress(weekId, week);
  const [expandedDays, setExpandedDays] = useState({});
  const [activePopupData, setActivePopupData] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    if (dayId) {
      const activeDayNum = dayId.toLowerCase().replace("day-", "Day ");
      setExpandedDays((prev) => ({ ...prev, [activeDayNum]: true }));
    } else {
      setExpandedDays({ "Day 1": true });
    }
  }, [dayId, weekId]);

  if (!week) {
    return (
      <div className="empty-state">
        <p>Module folder not found.</p>
        <button type="button" onClick={() => navigate("/")}>
          Return Home
        </button>
      </div>
    );
  }

  const toggleDayAccordion = (targetDayNum) => {
    setExpandedDays((prev) => ({
      ...prev,
      [targetDayNum]: !prev[targetDayNum],
    }));
  };

  const handleLabelClick = (e, item, isCodeSection) => {
    if (e.target.type === "checkbox") return;
    setCopySuccess(false);
    const itemKey = `${item.dayNum}_${item.label}`;

    if (isCodeSection && item.content) {
      setActivePopupData({
        title: item.label,
        content: item.content,
        isCode: true,
        itemKey: itemKey,
      });
    } else if (item.answer) {
      setActivePopupData({
        title: item.label,
        content: item.answer,
        isCode: false,
        itemKey: itemKey,
      });
    } else {
      markComplete(itemKey);
    }
  };

  const handleCloseModal = () => {
    if (activePopupData?.itemKey) {
      markComplete(activePopupData.itemKey);
    }
    setActivePopupData(null);
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <main className="checklist-layout-container">
      <div className="checklist-top-nav">
        <button
          type="button"
          className="back-to-curriculum-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Curriculum
        </button>

        <div className="module-banner-header">
          <span className="module-badge-tag">
            {week.badgeText || "Module 01"}
          </span>
          <h1 className="week-checklist-heading">{week.title} Checklist</h1>
        </div>
      </div>

      <div className="checklist-workspace-grid">
        <div className="left-tracking-panel">
          <div className="panel-bar-title">Progress Tracking Checklist</div>
          <div className="accordion-group">
            {week.days.map((day) => (
              <AccordionItem
                key={day.dayNum}
                weekId={weekId}
                day={day}
                isExpanded={!!expandedDays[day.dayNum]}
                onToggle={toggleDayAccordion}
                completedItems={completedItems}
                handleLabelClick={handleLabelClick}
              />
            ))}
          </div>
        </div>
        <ProgressPanel
          progressPercentage={progressPercentage}
          onReset={resetProgress}
        />
      </div>

      {activePopupData && (
        <SandboxModal
          activePopupData={activePopupData}
          onClose={handleCloseModal}
          onCopy={copyToClipboard}
          copySuccess={copySuccess}
        />
      )}
    </main>
  );
};

export default WeekPage;