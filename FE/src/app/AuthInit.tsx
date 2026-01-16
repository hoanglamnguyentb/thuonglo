'use client';

import authService from '@/services/auth/auth.service';
import { setUserInfo, setLogout } from '@/store/auth/AuthSlice';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';

export default function AuthInit() {
  const dispatch = useDispatch<AppDispatch>();
  const userInfo = useSelector((state: RootState) => state.auth.User);

  useEffect(() => {
    const token = localStorage.getItem('AccessToken');
    if (!token || userInfo) return;

    authService
      .getInfo()
      .then((res) => {
        if (res.status) {
          dispatch(setUserInfo(res));
        } else {
          dispatch(setLogout());
        }
      })
      .catch(() => {
        dispatch(setLogout());
      });
  }, [userInfo, dispatch]);

  return null;
}
