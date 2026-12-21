"use client";

import { useCallback, useRef, KeyboardEvent } from "react";
import { useAtom } from "jotai";
import { activeTabState, lastUpdatedTextState } from "@/lib/state/atoms";
import css from "./Header.module.scss";

type TabValue = 'dashboard' | 'teams' | 'training' | 'injury' | 'weekly-winners';

const TABS: { value: TabValue; label: string }[] = [
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'teams', label: 'Teams' },
  { value: 'training', label: 'Training Volume' },
  { value: 'injury', label: 'Injury Insights (Beta)' },
  { value: 'weekly-winners', label: 'Weekly Winners' },
];

export default function Header() {
  const [activeTab, setActiveTab] = useAtom(activeTabState);
  const [lastUpdatedText] = useAtom(lastUpdatedTextState);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = TABS.findIndex((tab) => tab.value === activeTab);

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        nextIndex = (index + 1) % TABS.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        nextIndex = (index - 1 + TABS.length) % TABS.length;
        break;
      case 'Home':
        event.preventDefault();
        nextIndex = 0;
        break;
      case 'End':
        event.preventDefault();
        nextIndex = TABS.length - 1;
        break;
    }

    if (nextIndex !== null) {
      tabRefs.current[nextIndex]?.focus();
      setActiveTab(TABS[nextIndex].value);
    }
  }, [setActiveTab]);

  return (
    <header className={css.header}>
      <div className={css.main}>
        <h1 className={css.h1}>Bullshark Analytics 🦈</h1>
        <div className={css.subtitleContainer}>
          <p className={css.subtitle} aria-live="polite">{lastUpdatedText}</p>
        </div>
      </div>
      <nav className={css.actions} aria-label="Main navigation">
        <div className={css.navGroup} role="tablist" aria-label="Dashboard views">
          {TABS.map((tab, index) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                ref={(el) => { tabRefs.current[index] = el; }}
                className={`${css.navPill} ${isActive ? css.navPillActive : ""}`}
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.value)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                role="tab"
                type="button"
                tabIndex={isActive ? 0 : -1}
                id={`tab-${tab.value}`}
                aria-controls={`panel-${tab.value}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
