import { useEffect } from 'react';
import { fetchUsers } from './usersSlice';
import { useAppDispatch, useAppSelector } from '../../app/hooks';

export const useFetchUsers = () => {
  const dispatch = useAppDispatch();
  const { list, loading } = useAppSelector((s) => s.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return { users: list, loading };
};
