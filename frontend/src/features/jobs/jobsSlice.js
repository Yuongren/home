import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  jobs: [],
  selectedJob: null,
  filters: {
    category: 'all',
    urgency: 'all',
    minBudget: 0,
    maxBudget: 5000,
    greenCertified: false,
  },
  sortBy: 'created_at',
  sortOrder: 'desc',
  isLoading: false,
  error: null,
};

const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    setJobs: (state, action) => {
      state.jobs = action.payload;
    },
    
    setSelectedJob: (state, action) => {
      state.selectedJob = action.payload;
    },
    
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    
    setSort: (state, action) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;
    },
    
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action) => {
      state.error = action.payload;
    },
    
    clearError: (state) => {
      state.error = null;
    },
    
    addJob: (state, action) => {
      state.jobs.unshift(action.payload);
    },
    
    updateJobInList: (state, action) => {
      const index = state.jobs.findIndex(job => job.id === action.payload.id);
      if (index !== -1) {
        state.jobs[index] = action.payload;
      }
    },
    
    removeJobFromList: (state, action) => {
      state.jobs = state.jobs.filter(job => job.id !== action.payload);
    },
  },
});

export const {
  setJobs,
  setSelectedJob,
  setFilters,
  clearFilters,
  setSort,
  setLoading,
  setError,
  clearError,
  addJob,
  updateJobInList,
  removeJobFromList,
} = jobsSlice.actions;

export const selectJobs = (state) => state.jobs.jobs;
export const selectSelectedJob = (state) => state.jobs.selectedJob;
export const selectFilters = (state) => state.jobs.filters;
export const selectSort = (state) => state.jobs.sortBy;
export const selectJobsLoading = (state) => state.jobs.isLoading;
export const selectJobsError = (state) => state.jobs.error;

export default jobsSlice.reducer;