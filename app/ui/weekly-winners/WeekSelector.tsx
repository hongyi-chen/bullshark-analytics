import { format, parseISO, addWeeks, subWeeks, startOfWeek, isAfter } from 'date-fns';
import css from '../dashboard/Filters.module.scss';
import weekSelectorCss from './WeekSelector.module.scss';

interface WeekSelectorProps {
  selectedWeek: string;
  onWeekChange: (week: string) => void;
}

export default function WeekSelector({ selectedWeek, onWeekChange }: WeekSelectorProps) {
  const weekDate = parseISO(selectedWeek);
  const weekLabel = format(weekDate, 'MMM d, yyyy');

  const handlePrevious = () => {
    const prev = subWeeks(weekDate, 1);
    onWeekChange(format(prev, 'yyyy-MM-dd'));
  };

  const handleNext = () => {
    const next = addWeeks(weekDate, 1);
    const now = startOfWeek(new Date(), { weekStartsOn: 1 });

    if (isAfter(next, now)) return;

    onWeekChange(format(next, 'yyyy-MM-dd'));
  };

  const isCurrentWeek = selectedWeek === format(
    startOfWeek(new Date(), { weekStartsOn: 1 }),
    'yyyy-MM-dd'
  );

  return (
    <nav className={css.card} aria-label="Week navigation">
      <div className={css.group}>
        <span className={css.label} id="week-selection-label">Week Selection</span>
        <div className={css.pillRow} role="group" aria-labelledby="week-selection-label">
          <button
            className={css.pill}
            onClick={handlePrevious}
            type="button"
            aria-label="Go to previous week"
          >
            ← Previous Week
          </button>
          <div 
            className={weekSelectorCss.weekDisplay}
            aria-live="polite"
            aria-atomic="true"
          >
            Week of {weekLabel}
          </div>
          <button
            className={`${css.pill} ${isCurrentWeek ? weekSelectorCss.disabled : ''}`}
            onClick={handleNext}
            type="button"
            disabled={isCurrentWeek}
            aria-label={isCurrentWeek ? 'Cannot go to next week (current week selected)' : 'Go to next week'}
          >
            Next Week →
          </button>
        </div>
      </div>
    </nav>
  );
}
