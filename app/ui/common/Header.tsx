"use client";

import { useAtom } from "jotai";
import { activeTabState, lastUpdatedTextState } from "@/lib/state/atoms";
import css from "./Header.module.scss";

type TabValue = 'dashboard' | 'teams' | 'training' | 'injury' | 'weekly-winners';

interface NavButtonProps {
  label: string;
  value: TabValue;
  activeTab: TabValue;
  onClick: (value: TabValue) => void;
}

function NavButton({ label, value, activeTab, onClick }: NavButtonProps) {
  const isActive = activeTab === value;
  return (
    <button
      className={`${css.navPill} ${isActive ? css.navPillActive : ""}`}
      aria-current={isActive ? "page" : undefined}
      onClick={() => onClick(value)}
      type="button"
    >
      {label}
    </button>
  );
}

export default function Header() {
  const [activeTab, setActiveTab] = useAtom(activeTabState);
  const [lastUpdatedText] = useAtom(lastUpdatedTextState);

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
        <div className={css.navGroup}>
          <NavButton
            label="Dashboard"
            value="dashboard"
            activeTab={activeTab}
            onClick={setActiveTab}
          />
          <NavButton
            label="Teams"
            value="teams"
            activeTab={activeTab}
            onClick={setActiveTab}
          />
          <NavButton
            label="Training Volume"
            value="training"
            activeTab={activeTab}
            onClick={setActiveTab}
          />
          <NavButton
            label="Injury Insights (Beta)"
            value="injury"
            activeTab={activeTab}
            onClick={setActiveTab}
          />
          <NavButton
            label="Weekly Winners"
            value="weekly-winners"
            activeTab={activeTab}
            onClick={setActiveTab}
          />
        </div>
      </nav>
    </header>
  );
}
