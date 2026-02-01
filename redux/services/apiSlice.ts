import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '@/redux/store';
import { logout, setAuth } from '@/redux/features/authSlice';
import { Mutex } from 'async-mutex';

const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl: 'http://127.0.0.1:8000/api',

  prepareHeaders: (headers, { getState }) => {
    let token = localStorage.getItem('access');

    if (!token) {
      token = (getState() as RootState).auth.accessToken;
    }

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
      console.log('✅ RTK Query هدر ست کرد: Bearer', token.substring(0, 20) + '...');
    } else {
      console.log('⚠️ توکن پیدا نشد — هدر Authorization ست نشد');
    }

    return headers;
  },
});

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  await mutex.waitForUnlock();
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();
      try {
        const refreshToken = localStorage.getItem('refresh') || (api.getState() as RootState).auth.refreshToken;

        if (refreshToken) {
          const refreshResult = await baseQuery(
            {
              url: '/jwt/refresh/',
              method: 'POST',
              body: { refresh: refreshToken },
            },
            api,
            extraOptions
          );

          if (refreshResult.data) {
            const newAccess = (refreshResult.data as any).access;
            localStorage.setItem('access', newAccess);
            api.dispatch(setAuth({ access: newAccess, refresh: refreshToken }));

            result = await baseQuery(args, api, extraOptions);
          } else {
            api.dispatch(logout());
            localStorage.removeItem('access');
            localStorage.removeItem('refresh');
          }
        } else {
          api.dispatch(logout());
        }
      } finally {
        release();
      }
    } else {
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }

  return result;
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
 
  }),
});