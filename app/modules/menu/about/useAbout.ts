import { useCallback, useEffect, useRef } from 'react';
import { AppConst } from '@constants';
import { AboutUsResponse } from '@models';
import { useAppDispatch, useAppSelector, AboutUsActions, AboutUsSelectors } from '@redux-tl';
import type { APIDispatch } from '@configs';

type AboutUsHookReturnType = {
  aboutUsData: string | null | undefined;
  isLoading: boolean;
};

export default function useAbout(): AboutUsHookReturnType {
  const dispatch = useAppDispatch();
  const refAboutUsDispatch = useRef<APIDispatch<AboutUsResponse>>();
  const aboutUsData = useAppSelector(AboutUsSelectors.getAboutUsData);
  const isLoading = useAppSelector(AboutUsSelectors.getLoading);

  const fetchAboutUs = useCallback(() => {
    refAboutUsDispatch.current = dispatch(
      AboutUsActions.aboutUsRequest({
        data: {
          api_token: AppConst.token
        }
      })
    );
  }, [dispatch]);

  useEffect(() => {
    fetchAboutUs();
  }, [fetchAboutUs]);

  useEffect(() => {
    return () => {
      refAboutUsDispatch?.current?.abort();
    };
  }, []);

  return {
    aboutUsData,
    isLoading
  };
}
