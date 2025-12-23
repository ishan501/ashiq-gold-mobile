export type CalendarHookReturnType = {
  calendarUrl: string;
  loading: boolean;
  onWebViewLoad: () => void;
  resetKey: number;
  resetWebView: () => void;
};
