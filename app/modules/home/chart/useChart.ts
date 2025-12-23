import { useCallback, useState } from 'react';
import type { ChartHookReturnType } from './types';

const TRADINGVIEW_URL = 'https://www.tradingview.com/chart/?symbol=OANDA%3AXAUUSD';

export default function useChart(): ChartHookReturnType {
  const [chartInput, setChartInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [resetKey, setResetKey] = useState(0);

  const chartUrl = TRADINGVIEW_URL;

  const onWebViewLoad = useCallback(() => {
    setLoading(false);
  }, []);

  const onChartChange = useCallback((text: string) => {
    setChartInput(text);
  }, []);

  const setChart = useCallback(() => {
    // Implement chart logic here
  }, []);

  const resetWebView = useCallback(() => {
    setResetKey((prev) => prev + 1);
    setLoading(true);
  }, []);

  return {
    chartInput,
    onChartChange,
    setChart,
    chartUrl,
    loading,
    onWebViewLoad,
    resetKey,
    resetWebView
  };
}
