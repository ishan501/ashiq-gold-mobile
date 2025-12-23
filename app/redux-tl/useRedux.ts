import { type TypedUseSelectorHook, useSelector, useDispatch } from 'react-redux';
import type { RootStateType, AppDispatchType } from './Store';

export const useAppDispatch = () => useDispatch<AppDispatchType>();

export const useAppSelector: TypedUseSelectorHook<RootStateType> = useSelector;
