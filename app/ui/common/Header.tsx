"use client";

import { useAtom } from "jotai";
import { useRef, useCallback, KeyboardEvent } from "react";
import { activeTabState, lastUpdatedTextState } from "@/lib/state/atoms";
import css from "./Header.module.scss";

type TabId = 'dashboard' | 'teams' | 'training' | 'injury' | 'weekly-winners';

const TAB_ORDER: TabId[] = ['dashboard', 'teams', 'training', 'injury', 'weekly-winners'];

const TAB_LABELS: Record<TabId, string> = {
  dashboard: 'Dashboard',
  teams: 'Teams',
  training: 'Training Volume',
  injury: 'Injury Insights (Beta)',
  'weekly-winners': 'Weekly Winners',
};

export default function Header() {
  const [activeTab, setActiveTab] = useAtom(activeTabState);
  const [lastUpdatedText] = useAtom(lastUpdatedTextState);
  const tabsRef = useRef<Map<TabId, HTMLButtonElement>>(new Map());

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLButtonElement>, currentTab: TabId) => {
    const currentIndex = TAB_ORDER.indexOf(currentTab);
    let newIndex: number | null = null;

    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        newIndex = (currentIndex + 1) % TAB_ORDER.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        newIndex = (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length;
        break;
      case 'Home':
        e.preventDefault();
        newIndex = 0;
        break;
      case 'End':
        e.preventDefault();
        newIndex = TAB_ORDER.length - 1;
        break;
      default:
        return;
    }

    if (newIndex !== null) {
      const newTab = TAB_ORDER[newIndex];
      setActiveTab(newTab);
      tabsRef.current.get(newTab)?.focus();
    }
  }, [setActiveTab]);

  const setTabRef = useCallback((tabId: TabId) => (el: HTMLButtonElement | null) => {
    if (el) {
      tabsRef.current.set(tabId, el);
    } else {
      tabsRef.current.delete(tabId);
    }
  }, []);

  return (
    <header className={css.header}>
      <div className={css.main}>
        <h1 className={css.h1}>
          Bullshark Analytics{" "}
          <span role="img" aria-label="shark">🦈</span>
        </h1>
        <div className={css.subtitleContainer}>
          <p className={css.subtitle} aria-live="polite">{lastUpdatedText}</p>
        </div>
      </div>
      <nav className={css.actions} aria-label="Main navigation">
        <div className={css.navGroup} role="tablist" aria-label="Dashboard views">
          {TAB_ORDER.map((tabId) => (
            <button
              key={tabId}
              ref={setTabRef(tabId)}
              className={`${css.navPill} ${activeTab === tabId ? css.navPillActive : ""}`}
              aria-selected={activeTab === tabId}
              aria-controls={`tabpanel-${tabId}`}
              onClick={() => setActiveTab(tabId)}
              onKeyDown={(e) => handleKeyDown(e, tabId)}
              role="tab"
              type="button"
              tabIndex={activeTab === tabId ? 0 : -1}
              id={`tab-${tabId}`}
            >
              {TAB_LABELS[tabId]}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
