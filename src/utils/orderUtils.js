export const formatOrderCurrency = (value) => {

    return Number(value ?? 0).toLocaleString("hr-HR", {
        style: "currency",
        currency: "EUR",
    });
};


export const formatOrderDate = (value) => {

    if (!value) return "—";

    return new Date(value).toLocaleString("hr-HR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
};


export const groupOrderItemsByPerformance = (
    orderItems = []
) => {

    const groups = new Map();

    orderItems.forEach((item) => {

        const performanceId = item.performanceId;

        if (!groups.has(performanceId)) {

            groups.set(performanceId, {

                performanceId,

                performanceName: item.performanceName,

                hallName: item.hallName,

                performanceDateTime:
                    item.performanceDateTime,

                tickets: [],

                totalAmount: 0,
            });
        }

        const group = groups.get(performanceId);

        group.tickets.push(item);

        group.totalAmount += Number(
            item.orderedPerformancePrice ?? 0
        );
    });

    return Array.from(groups.values());
};


export const isUpcomingPerformance = (dateTime) => {

    if (!dateTime) return false;

    return new Date(dateTime).getTime() > Date.now();
};