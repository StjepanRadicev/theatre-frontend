const initialState = {
    adminOrders: null,
    pagination: {},
    userOrders: [],
    userOrdersPagination: {},

    myOrders: [],
    myOrdersPagination: {},

    myOrdersStatistics: {
        totalOrders: 0,
        totalTickets: 0,
    },

    myOrdersLoading: false,
    myOrdersError: null,
    myOrdersRequestId: null,
};

export const orderReducer = (state = initialState, action ) => {
    switch (action.type) {
        case "GET_ADMIN_ORDERS":
            return {
                ...state,
                adminOrders: action.payload,
                pagination: {
                    ...state.pagination,
                    pageNumber: action.pageNumber,
                    pageSize: action.pageSize,
                    totalElements: action.totalElements,
                    totalPages: action.totalPages,
                    lastPage: action.lastPage,
                },
            };

        case "GET_USER_ORDERS":
            return {
                ...state,
                userOrders: action.payload,
                userOrdersPagination: {
                    pageNumber: action.pageNumber,
                    pageSize: action.pageSize,
                    totalElements: action.totalElements,
                    totalPages: action.totalPages,
                    lastPage: action.lastPage,
                },
            };


        case "orders/fetchMyOrders/pending":

            return {
                ...state,
                myOrders: [],
                myOrdersLoading: true,
                myOrdersError: null,
                myOrdersRequestId: action.meta.requestId,
            };


        case "orders/fetchMyOrders/fulfilled":

            if (
                state.myOrdersRequestId !== action.meta.requestId
            ) {
                return state;
            }

            return {
                ...state,

                myOrders: action.payload.orders.content,

                myOrdersPagination: {
                    pageNumber: action.payload.orders.pageNumber,
                    pageSize: action.payload.orders.pageSize,
                    totalElements: action.payload.orders.totalElements,
                    totalPages: action.payload.orders.totalPages,
                    lastPage: action.payload.orders.lastPage,
                },

                myOrdersStatistics: {
                    totalOrders: action.payload.totalOrders,
                    totalTickets: action.payload.totalTickets,
                },

                myOrdersLoading: false,
                myOrdersError: null,
                myOrdersRequestId: null,
            };


        case "orders/fetchMyOrders/rejected":

            if (
                state.myOrdersRequestId !== action.meta.requestId
            ) {
                return state;
            }

            return {
                ...state,
                myOrders: [],
                myOrdersPagination: {},
                myOrdersStatistics: {
                    totalOrders: 0,
                    totalTickets: 0,
                },
                myOrdersLoading: false,

                myOrdersError: action.meta.aborted
                    ? null
                    : action.payload || {
                        message: action.error.message,
                    },

                myOrdersRequestId: null,
            };


        case "CLEAR_MY_ORDERS":

            return {
                ...state,
                myOrders: [],
                myOrdersPagination: {},
                myOrdersStatistics: {
                    totalOrders: 0,
                    totalTickets: 0,
                },
                myOrdersLoading: false,
                myOrdersError: null,
                myOrdersRequestId: null,
            };
        default:
            return state;
    }
    
};