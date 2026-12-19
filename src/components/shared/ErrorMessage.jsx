import Alert from "@mui/material/Alert";

const ErrorMessage = ({ message }) => {
    return (
        <Alert
            severity="error"
            className="mt-8"
            sx={{
                backgroundColor: "rgba(239, 68, 68, 0.1)",
                color: "#fca5a5",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                borderRadius: "10px",
                fontFamily: "Montserrat, sans-serif",
                "& .MuiAlert-icon": {
                    color: "#f87171",
                },
            }}
        >
            {message || "Došlo je do neočekivane pogreške."}
        </Alert>
    );
};

export default ErrorMessage;