import React, { useState } from "react";

import { FaDownload } from "react-icons/fa";

import { CircularProgress } from "@mui/material";

import toast from "react-hot-toast";

import {
    downloadTicketsPdf,
} from "../../utils/ticketUtils";


const TicketDownloadButton = ({
    orderId,
    performanceId = null,
    fullWidth = false,
}) => {

    const [downloading, setDownloading] =
        useState(false);


    const handleDownload = async () => {

        if (downloading) return;

        setDownloading(true);

        try {

            await downloadTicketsPdf(
                orderId,
                performanceId
            );

        } catch (error) {

            let message =
                "Preuzimanje ulaznica nije uspjelo.";


            // Kod responseType: blob i pogreška
            // s backenda može biti vraćena kao Blob.

            if (error?.response?.data instanceof Blob) {

                try {

                    const text =
                        await error.response.data.text();

                    const data = JSON.parse(text);

                    message = data.message || message;

                } catch {

                    // Zadržavamo zadanu poruku.
                }

            } else {

                message =
                    error?.response?.data?.message ||
                    message;
            }


            toast.error(message);

        } finally {

            setDownloading(false);
        }
    };


    const label = performanceId == null

        ? "Preuzmi sve ulaznice (PDF)"

        : "Preuzmi ulaznicu (PDF)";


    return (

        <button

            type="button"

            disabled={downloading}

            onClick={handleDownload}

            className={`
                flex items-center justify-center gap-2
                rounded-lg px-4 py-3
                bg-slate-800 text-white
                text-sm font-medium
                hover:bg-slate-700
                transition-colors
                disabled:opacity-50
                disabled:cursor-not-allowed
                ${fullWidth ? "w-full" : ""}
            `}

        >

            {downloading ? (

                <CircularProgress

                    size={16}

                    color="inherit"

                />

            ) : (

                <FaDownload size={14} />

            )}


            {downloading

                ? "Preuzimanje..."

                : label
            }

        </button>
    );
};

export default TicketDownloadButton;