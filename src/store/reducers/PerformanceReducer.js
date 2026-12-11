const initialState = {
    performances: null,
    shows: null,
    categories: null,
    pagination: {},

    performanceDetails: null,
    detailsLoading: false,
    detailsError: null,

    performanceBuyers: [],
    buyersPagination: {},
    buyersLoading: false,
    buyersError: null,
    buyersPerformanceId: null,
    buyersRequestId: null,
};


export const performanceReducer = (state = initialState, action) => {
    switch (action.type) {
        case "FETCH_PERFORMANCES":
            return {
                ...state,
                performances: action.payload,
                pagination: {
                    ...state.pagination,
                    pageNumber: action.pageNumber,
                    pageSize: action.pageSize,
                    totalElements: action.totalElements,
                    totalPages: action.totalPages,
                    lastPage: action.lastPage,
                },
            };

        case "FETCH_CATEGORIES":
            return {
                ...state,
                categories: action.payload,
                pagination: {
                    ...state.pagination,
                    pageNumber: action.pageNumber,
                    pageSize: action.pageSize,
                    totalElements: action.totalElements,
                    totalPages: action.totalPages,
                    lastPage: action.lastPage,
                },
            };

        case "FETCH_PERFORMANCE_DETAILS_REQUEST":
            return {
                ...state,
                performanceDetails: null,
                detailsLoading: true,
                detailsError: null,
            };

        case "FETCH_PERFORMANCE_DETAILS_SUCCESS":
            return {
                ...state,
                performanceDetails: action.payload,
                detailsLoading: false,
                detailsError: null,
            };

        case "FETCH_PERFORMANCE_DETAILS_ERROR":
            return {
                ...state,
                performanceDetails: null,
                detailsLoading: false,
                detailsError: action.payload,
            };

        case "performance/fetchPerformanceBuyers/pending":

        return {
            ...state,
            performanceBuyers: [],
            buyersPagination:
                String(state.buyersPerformanceId) ===
                String(action.meta.arg.performanceId)
                    ? state.buyersPagination
                    : {},
            buyersLoading: true,
            buyersError: null,
            buyersPerformanceId: action.meta.arg.performanceId,
            buyersRequestId: action.meta.requestId,
        };


    case "performance/fetchPerformanceBuyers/fulfilled":

        if (
            state.buyersRequestId !== action.meta.requestId
        ) {
            return state;
        }

        return {
            ...state,
            performanceBuyers: action.payload.content,

            buyersPagination: {
                pageNumber: action.payload.pageNumber,
                pageSize: action.payload.pageSize,
                totalElements: action.payload.totalElements,
                totalPages: action.payload.totalPages,
                lastPage: action.payload.lastPage,
            },

            buyersLoading: false,
            buyersError: null,
            buyersRequestId: null,
        };


    case "performance/fetchPerformanceBuyers/rejected":

        if (
            state.buyersRequestId !== action.meta.requestId
        ) {
            return state;
        }

        return {
            ...state,
            performanceBuyers: [],
            buyersPagination: {},
            buyersLoading: false,

            buyersError: action.meta.aborted
                ? null
                : action.payload || {
                    message: action.error.message,
                },

            buyersRequestId: null,
        };
            
        default:
            return state;
    }
};