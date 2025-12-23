export type ChartHookReturnType = {
  // chart input
  chartInput: string;
  onChartChange: (text: string) => void;

  // chart listing dropdown
  headerChartList: any[];
  setChart: () => void;
  chartValue: string | undefined;
  dropdownValue: any | undefined;
  onDropdownValueChange: (item: any) => void;

  // WebView logic
  chartUrl: string;
  loading: boolean;
  onWebViewLoad: () => void;
  resetKey: number;
  resetWebView: () => void;
};
