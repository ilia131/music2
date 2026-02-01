import { apiSlice } from './apiSlice';

export const songidApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getsongid: builder.query({
        query: ({id}) => `/artists/${id}/`,
      }),
  }),
});

export const { useGetsongidQuery} = songidApiSlice;
