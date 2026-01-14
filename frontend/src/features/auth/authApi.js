// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// export const api = createApi({
//   baseQuery: fetchBaseQuery({
//     baseUrl: process.env.REACT_APP_API_URL || 'http://localhost:8000',
//     prepareHeaders: (headers, { getState }) => {
//       const token = getState().auth.token;
//       if (token) {
//         headers.set('authorization', `Bearer ${token}`);
//       }
//       return headers;
//     },
//   }),
//   endpoints: (builder) => ({
//     login: builder.mutation({
//       query: (credentials) => ({
//         url: '/login',
//         method: 'POST',
//         body: new URLSearchParams({
//           username: credentials.email,
//           password: credentials.password,
//         }),
//         headers: {
//           'Content-Type': 'application/x-www-form-urlencoded',
//         },
//       }),
//     }),
//     register: builder.mutation({
//       query: (userData) => ({
//         url: '/register',
//         method: 'POST',
//         body: userData,
//       }),
//     }),
//     forgotPassword: builder.mutation({
//       query: (email) => ({
//         url: '/forgot-password',
//         method: 'POST',
//         body: { email },
//       }),
//     }),
//     resetPassword: builder.mutation({
//       query: (data) => ({
//         url: '/reset-password',
//         method: 'POST',
//         body: data,
//       }),
//     }),
//     getProfile: builder.query({
//       query: () => '/profile',
//     }),
//     updateProfile: builder.mutation({
//       query: (data) => ({
//         url: `/profiles/${data.id}`,
//         method: 'PATCH',
//         body: data,
//       }),
//     }),
//   }),
// });

// export const {
//   useLoginMutation,
//   useRegisterMutation,
//   useForgotPasswordMutation,
//   useResetPasswordMutation,
//   useGetProfileQuery,
//   useUpdateProfileMutation,
// } = api;