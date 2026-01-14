import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { setCredentials, logout } from '../features/auth/authSlice';

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  
  if (result?.error?.originalStatus === 401) {
    api.dispatch(logout());
  }
  
  return result;
};

export const api = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: ['User', 'Job', 'Quote', 'Service', 'Review'],
  endpoints: (builder) => ({
    // Auth endpoints - UPDATED WITH DEBUG LOGGING
    login: builder.mutation({
      query: (credentials) => ({
        url: '/login',
        method: 'POST',
        body: new URLSearchParams({
          username: credentials.email,
          password: credentials.password,
          grant_type: 'password',
        }),
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          console.log("✅ Login successful:", data);
          dispatch(setCredentials(data));
        } catch (error) {
          console.error('❌ Login failed:', error);
          alert(error.data?.detail || 'Login failed. Please try again.');
        }
      },
    }),
    
    register: builder.mutation({
      query: (userData) => ({
        url: '/register',
        method: 'POST',
        body: userData,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          console.log("✅ Registration successful:", data);
          dispatch(setCredentials(data));
        } catch (error) {
          console.error('❌ Registration failed:', error);
          // Show specific error message from backend
          const errorMessage = error.data?.detail || 'Registration failed. Please try again.';
          alert(errorMessage);
        }
      },
    }),
    
    forgotPassword: builder.mutation({
      query: (email) => ({
        url: '/forgot-password',
        method: 'POST',
        body: email,
      }),
    }),
    
    resetPassword: builder.mutation({
      query: (data) => ({
        url: '/reset-password',
        method: 'POST',
        body: data,
      }),
    }),
    
    // Service endpoints
    getServices: builder.query({
      query: ({ category, green_certified } = {}) => ({
        url: '/services',
        params: { category, green_certified },
      }),
      providesTags: ['Service'],
    }),
    
    // Job endpoints
    createJob: builder.mutation({
      query: (jobData) => ({
        url: '/jobs',
        method: 'POST',
        body: jobData,
      }),
      invalidatesTags: ['Job'],
    }),
    
    getOpenJobs: builder.query({
      query: ({ skip = 0, limit = 20, category } = {}) => ({
        url: '/jobs/open',
        params: { skip, limit, category },
      }),
      providesTags: ['Job'],
    }),
    
    getMyJobs: builder.query({
      query: ({ status } = {}) => ({
        url: '/my-jobs',
        params: { status },
      }),
      providesTags: ['Job'],
    }),
    
    getJob: builder.query({
      query: (jobId) => `/jobs/${jobId}`,
      providesTags: (result, error, arg) => [{ type: 'Job', id: arg }],
    }),
    
    updateJob: builder.mutation({
      query: ({ jobId, ...updates }) => ({
        url: `/jobs/${jobId}`,
        method: 'PUT',
        body: updates,
      }),
      invalidatesTags: (result, error, { jobId }) => [
        { type: 'Job', id: jobId },
        'Job',
      ],
    }),
    
    deleteJob: builder.mutation({
      query: (jobId) => ({
        url: `/jobs/${jobId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Job'],
    }),
    
    // Quote endpoints
    createQuote: builder.mutation({
      query: (quoteData) => ({
        url: '/quotes',
        method: 'POST',
        body: quoteData,
      }),
      invalidatesTags: ['Quote', 'Job'],
    }),
    
    getJobQuotes: builder.query({
      query: (jobId) => `/jobs/${jobId}/quotes`,
      providesTags: ['Quote'],
    }),
    
    acceptQuote: builder.mutation({
      query: (quoteId) => ({
        url: `/quotes/${quoteId}/accept`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Quote', 'Job'],
    }),
    
    deleteQuote: builder.mutation({
      query: (quoteId) => ({
        url: `/quotes/${quoteId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Quote'],
    }),
    
    // Professional endpoints
    getPros: builder.query({
      query: ({ skip = 0, limit = 20, service_id, min_rating } = {}) => ({
        url: '/pros',
        params: { skip, limit, service_id, min_rating },
      }),
    }),
    
    // Search endpoint
    searchJobs: builder.query({
      query: (params) => ({
        url: '/search',
        params,
      }),
      providesTags: ['Job'],
    }),
    
    // Dashboard endpoint
    getDashboardStats: builder.query({
      query: () => '/dashboard/stats',
    }),
    
    // Profile endpoint
    updateProfile: builder.mutation({
      query: ({ userId, ...updates }) => ({
        url: `/profiles/${userId}`,
        method: 'PATCH',
        body: updates,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Review endpoint
    createReview: builder.mutation({
      query: (reviewData) => ({
        url: '/reviews',
        method: 'POST',
        body: reviewData,
      }),
      invalidatesTags: ['Review', 'User'],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useGetServicesQuery,
  useCreateJobMutation,
  useGetOpenJobsQuery,
  useGetMyJobsQuery,
  useGetJobQuery,
  useUpdateJobMutation,
  useDeleteJobMutation,
  useCreateQuoteMutation,
  useGetJobQuotesQuery,
  useAcceptQuoteMutation,
  useDeleteQuoteMutation,
  useGetProsQuery,
  useSearchJobsQuery,
  useGetDashboardStatsQuery,
  useUpdateProfileMutation,
  useCreateReviewMutation,
} = api;