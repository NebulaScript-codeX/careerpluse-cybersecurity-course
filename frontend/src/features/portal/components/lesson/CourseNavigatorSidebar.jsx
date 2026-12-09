import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  BookOpen,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

export default function CourseNavigatorSidebar({
  modules = [],
  activeModuleId,
  activeLessonId,
  completedLessons = [],
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedModules, setExpandedModules] = useState(() => ({
    [activeModuleId]: true,
  }));

  const toggleModule = (modId) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  if (collapsed) {
    return (
      <aside className="cp-nav-sidebar--collapsed">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          title="Expand Course Navigator"
          className="cp-icon-btn"
        >
          <PanelLeftOpen size={16} />
        </button>
      </aside>
    );
  }

  return (
    <aside className="cp-nav-sidebar">
      <div className="cp-nav-header">
        <div>
          <h2 className="cp-nav-title">Course Navigator</h2>
          <p className="cp-nav-subtitle">{modules.length} Modules · Live Sync</p>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed(true)}
          title="Collapse Course Navigator"
          className="cp-icon-btn"
        >
          <PanelLeftClose size={16} />
        </button>
      </div>

      <div className="cp-nav-scroll">
        {modules.map((mod) => {
          const modNum = String(mod.moduleNumber).padStart(2, '0');
          const lessons = mod.lessons || [];
          const doneCount = lessons.filter((l) =>
            completedLessons.includes(l.id)
          ).length;
          const isExpanded = Boolean(expandedModules[modNum]);
          const pct = lessons.length > 0 ? (doneCount / lessons.length) * 100 : 0;

          return (
            <div key={modNum} className="cp-nav-module">
              <button
                type="button"
                onClick={() => toggleModule(modNum)}
                className="cp-nav-module-btn"
              >
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div className="cp-nav-module-meta">
                    <span>M{modNum}</span>
                    <span>
                      {doneCount}/{lessons.length}
                    </span>
                  </div>
                  <div className="cp-nav-module-title">{mod.title}</div>
                  <div className="cp-progress-track">
                    <div
                      className="cp-progress-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronDown size={16} color="#94a3b8" style={{ flexShrink: 0 }} />
                ) : (
                  <ChevronRight size={16} color="#94a3b8" style={{ flexShrink: 0 }} />
                )}
              </button>

              {isExpanded && (
                <div className="cp-nav-lessons">
                  {lessons.map((l) => {
                    const isActive = l.id === activeLessonId && modNum === activeModuleId;
                    const isDone = completedLessons.includes(l.id);

                    return (
                      <Link
                        key={l.id}
                        to={`/course/module/${modNum}/lesson/${l.id}`}
                        className={`cp-nav-lesson-link ${
                          isActive ? 'cp-nav-lesson-link--active' : ''
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 size={14} color="#34d399" style={{ flexShrink: 0 }} />
                        ) : (
                          <BookOpen size={14} color="#64748b" style={{ flexShrink: 0 }} />
                        )}
                        <span className="cp-nav-lesson-title">{l.title}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
