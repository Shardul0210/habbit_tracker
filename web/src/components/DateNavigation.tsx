'use client';

interface DateNavigationProps {
  selectedDate: string;
  availableDates: string[];
  onDateChange: (date: string) => void;
}

export default function DateNavigation({
  selectedDate,
  availableDates,
  onDateChange,
}: DateNavigationProps) {
  const getLocalDateString = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatDisplayDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    const todayStr = getLocalDateString(today);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = getLocalDateString(tomorrow);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = getLocalDateString(yesterday);

    if (dateStr === todayStr) {
      return 'Today';
    } else if (dateStr === tomorrowStr) {
      return 'Tomorrow';
    } else if (dateStr === yesterdayStr) {
      return 'Yesterday';
    }

    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const goToPreviousDate = () => {
    const currentIndex = availableDates.indexOf(selectedDate);
    if (currentIndex > 0) {
      onDateChange(availableDates[currentIndex - 1]);
    }
  };

  const goToNextDate = () => {
    const currentIndex = availableDates.indexOf(selectedDate);
    if (currentIndex < availableDates.length - 1) {
      onDateChange(availableDates[currentIndex + 1]);
    }
  };

  const currentIndex = availableDates.indexOf(selectedDate);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < availableDates.length - 1;

  return (
    <div className="bg-card p-4 rounded-xl border border-border shadow-sm mb-4">
      <div className="flex items-center justify-between">
        <button
          onClick={goToPreviousDate}
          disabled={!hasPrevious}
          className="p-2 rounded-lg hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous date"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="flex flex-col items-center">
          <span className="text-lg font-semibold text-foreground">
            {formatDisplayDate(selectedDate)}
          </span>
          <span className="text-xs text-muted">
            {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>

        <button
          onClick={goToNextDate}
          disabled={!hasNext}
          className="p-2 rounded-lg hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Next date"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {availableDates.length > 1 && (
        <div className="flex justify-center gap-1 mt-3 flex-wrap">
          {availableDates.map((date) => (
            <button
              key={date}
              onClick={() => onDateChange(date)}
              className={`px-2 py-1 text-xs rounded-md transition-colors ${
                date === selectedDate
                  ? 'bg-primary text-white'
                  : 'bg-secondary text-foreground hover:bg-muted'
              }`}
            >
              {new Date(date + 'T00:00:00').getDate()}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
