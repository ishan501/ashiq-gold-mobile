import { useCallback, useEffect, useRef } from 'react';
import { AppConst } from '@constants';
import { BankDetailsResponse } from '@models';
import {
  useAppDispatch,
  useAppSelector,
  BankDetailsActions,
  BankDetailsSelectors
} from '@redux-tl';
import type { APIDispatch } from '@configs';

type BankDetailsHookReturnType = {
  bankDetails: string | null | undefined;
  isLoading: boolean;
};

export default function useBankDetails(): BankDetailsHookReturnType {
  const dispatch = useAppDispatch();
  const refBankDetailsDispatch = useRef<APIDispatch<BankDetailsResponse>>();
  const bankDetails = useAppSelector(BankDetailsSelectors.getBankDetails);
  const isLoading = useAppSelector(BankDetailsSelectors.getLoading);

  const fetchBankDetails = useCallback(() => {
    refBankDetailsDispatch.current = dispatch(
      BankDetailsActions.bankDetailsRequest({
        data: {
          api_token: AppConst.token
        }
      })
    );
  }, [dispatch]);

  useEffect(() => {
    fetchBankDetails();
  }, [fetchBankDetails]);

  useEffect(() => {
    return () => {
      refBankDetailsDispatch?.current?.abort();
    };
  }, []);

  return {
    bankDetails,
    isLoading
  };
}
