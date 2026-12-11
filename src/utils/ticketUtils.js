import api from "../api/api";


export const downloadTicketsPdf = async (
    orderId,
    performanceId = null
) => {

    const endpoint = performanceId == null

        ? `/user/orders/${orderId}/tickets/pdf`

        : `/user/orders/${orderId}/performances/${performanceId}/tickets/pdf`;


    const response = await api.get(

        endpoint,

        {
            responseType: "blob",
        }
    );


    const blob = new Blob(

        [response.data],

        {
            type: "application/pdf",
        }
    );


    const filename = performanceId == null

        ? `ulaznice-${orderId}.pdf`

        : `ulaznica-${orderId}-${performanceId}.pdf`;


    const url = window.URL.createObjectURL(blob);


    const link = document.createElement("a");

    link.href = url;

    link.download = filename;


    document.body.appendChild(link);

    link.click();

    link.remove();


    setTimeout(() => {

        window.URL.revokeObjectURL(url);

    }, 1000);
};