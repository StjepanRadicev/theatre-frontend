import { DNA } from "react-loader-spinner";

const Loader = ({ text }) => {
    return (
        <div role="status" className="flex justify-center items-center w-full min-h-[350px] py-10">
            <div className="flex flex-col items-center gap-4">
                <DNA
                    visible={true}
                    height="80"
                    width="80"
                    ariaLabel="Učitavanje"
                    wrapperClass="dna-wrapper"
                />
                <p className="text-theatre-muted text-sm font-medium">
                    {text || "Molimo pričekajte..."}
                </p>
            </div>
        </div>
    );
};

export default Loader;