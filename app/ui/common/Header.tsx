"use client";

import { useCallback, useRef, KeyboardEvent } from "react";
import { useAtom } from "jotai";
import { activeTabState, lastUpdatedTextState } from "@/lib/state/atoms";
import css from "./Header.module.scss";

type TabId = 'dashboard' | 'teams' | 'training' | 'injury' | 'weekly-winners';

const TAB_ORDER: TabId[] = ['dashboard', 'teams', 'training', 'injury', 'weekly-winners'];

const TAB_LABELS: Record<TabId, string> = {
  'dashboard': 'Dashboard',
  'teams': 'Teams',
  'training': 'Training Volume',
  'injury': 'Injury Insights (Beta)',
  'weekly-winners': 'Weekly Winners',
};

export default function Header() {
  const [activeTab, setActiveTab] = useAtom(activeTabState);
  const [lastUpdatedText] = useAtom(lastUpdatedTextState);
  const tabRefs = useRef<Map<TabId, HTMLButtonElement>>(new Map());

  const setTabRef = useCallback((id: TabId) => (el: HTMLButtonElement | null) => {
    if (el) {
      tabRefs.current.set(id, el);
    } else {
      tabRefs.current.delete(id);
    }
  }, []);

  const focusTab = useCallback((id: TabId) => {
    const tab = tabRefs.current.get(id);
    if (tab) {
      tab.focus();
    }
  }, []);

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = TAB_ORDER.indexOf(activeTab);
    let newIndex = currentIndex;

    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        newIndex = currentIndex < TAB_ORDER.length - 1 ? currentIndex + 1 : 0;
        break;
      case 'ArrowLeft':
        event.preventDefault();
        newIndex = currentIndex > 0 ? currentIndex - 1 : TAB_ORDER.length - 1;
        break;
      case 'Home':
        event.preventDefault();
        newIndex = 0;
        break;
      case 'End':
        event.preventDefault();
        newIndex = TAB_ORDER.length - 1;
        break;
      default:
        return;
    }

    const newTab = TAB_ORDER[newIndex];
    setActiveTab(newTab);
    focusTab(newTab);
  }, [activeTab, setActiveTab, focusTab]);

  return (
    <header className={css.header}>
      <div className={css.main}>
        <h1 className={css.h1}>Bullshark Analytics 🦈</h1>
        <div className={css.subtitleContainer}>
          <p className={css.subtitle}>{lastUpdatedText}</p>
        </div>
      </div>
      <nav className={css.actions} aria-label="Primary navigation">
        <div 
          className={css.navGroup} 
          role="tablist" 
          aria-label="Application views"
          onKeyDown={handleKeyDown}
        >
          {TAB_ORDER.map((tabId) => {
            const isActive = activeTab === tabId;
            return (
              <button
                key={tabId}
                ref={setTabRef(tabId)}
                id={`tab-${tabId}`}
                className={`${css.navPill} ${isActive ? css.navPillActive : ""}`}
                onClick={() => setActiveTab(tabId)}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`tabpanel-${tabId}`}
                tabIndex={isActive ? 0 : -1}
              >
                {TAB_LABELS[tabId]}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
