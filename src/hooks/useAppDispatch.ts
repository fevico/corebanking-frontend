import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../app/store'

// Typed versions of useDispatch and useSelector
// Always use these instead of the raw hooks
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector = <T>(selector: (state: RootState) => T) =>
  useSelector(selector)