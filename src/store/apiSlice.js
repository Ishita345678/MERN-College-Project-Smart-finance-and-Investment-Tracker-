import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseURI = 'http://localhost:5000';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: baseURI }),

  // ✅ add Insights tag also
  tagTypes: ['Labels', 'Categories', 'Insights'],

  endpoints: (builder) => ({

    // ================= CATEGORIES =================
    getCategories: builder.query({
      query: () => '/api/categories',
      providesTags: ['Categories']
    }),

    // ================= LABELS (PIE CHART) =================
    getLabels: builder.query({
      query: () => '/api/labels',
      providesTags: ['Labels']
    }),

    // ================= INSIGHTS (NEW) =================
    getInsights: builder.query({
      query: () => '/api/insights',
      providesTags: ['Insights']
    }),

    // ================= ADD TRANSACTION =================
    addTransaction: builder.mutation({
      query: (initialTransaction) => ({
        url: '/api/transaction',
        method: 'POST',
        body: initialTransaction
      }),

      // 🔥 VERY IMPORTANT → update both graph + insights
      invalidatesTags: ['Labels', 'Insights']
    }),

    // ================= DELETE =================
    deleteTransaction: builder.mutation({
      query: (recordId) => ({
        url: '/api/transaction',
        method: 'DELETE',
        body: recordId
      }),

      // 🔥 update both
      invalidatesTags: ['Labels', 'Insights']
    })

  })
});

export default apiSlice;

// ================= EXPORT HOOKS =================
export const {
  useGetCategoriesQuery,
  useGetLabelsQuery,
  useGetInsightsQuery,   // 👈 NEW (use in Graph.js)
  useAddTransactionMutation,
  useDeleteTransactionMutation
} = apiSlice;