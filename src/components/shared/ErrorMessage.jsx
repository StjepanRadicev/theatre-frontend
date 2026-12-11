import React from "react";
import Alert from "@mui/material/Alert";

const ErrorMessage = ({ message }) => {
    return (
        <Alert severity="error" className="mt-8">
            {message}
        </Alert>
    );
};

export default ErrorMessage;