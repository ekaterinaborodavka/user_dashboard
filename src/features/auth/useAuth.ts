import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { login } from './authSlice';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, loading, error } = useAppSelector((s) => s.auth);

  return {
    user: user,
    loading: loading,
    error: error,
    isAuthenticated: Boolean(user),
    login: (data: { username: string; password: string }) =>
      dispatch(login(data)),
  };
};
