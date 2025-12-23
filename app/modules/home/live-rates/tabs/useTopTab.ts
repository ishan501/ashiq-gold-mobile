import { useCallback, useState } from 'react';
import type { ViewStyle } from 'react-native/types';

type UseTopTabHookReturnType = {
  selectedTab: number;
  onTabChange: (val: number) => void;
  getContentViewStyle: (tabIndex: number) => ViewStyle;
  getContentPointeEvent: (tabIndex: number) => 'auto' | 'none';
};

export function useTopTab(): UseTopTabHookReturnType {
  const [selectedTab, setSelectedTab] = useState(0);

  const onTabChange = useCallback((val: number) => {
    setSelectedTab(val);
  }, []);

  const getContentViewStyle = useCallback(
    (tabIndex: number) => {
      return {
        flex: selectedTab === tabIndex ? 1 : 0,
        display: selectedTab === tabIndex ? 'flex' : 'none'
      } as ViewStyle;
    },
    [selectedTab]
  );

  const getContentPointeEvent = useCallback(
    (tabIndex: number) => {
      return selectedTab === tabIndex ? 'auto' : 'none';
    },
    [selectedTab]
  );

  return { selectedTab, onTabChange, getContentViewStyle, getContentPointeEvent };
}
