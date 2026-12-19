const Skeleton = ({ rows = 12 }) => {
    return (
        <div role="status" aria-label="Učitavanje sadržaja" className="w-full space-y-4 animate-pulse py-5">
            {Array.from({ length: rows }, (_, index) => (
                <div key={index} className="flex items-center gap-3 w-full">
                    <div className={`h-3 rounded-full bg-slate-700 ${
                        index % 3 === 0 ? "w-1/4" : "flex-1"
                    }`} />
                    <div className={`h-3 rounded-full bg-slate-600 ${
                        index % 3 === 1 ? "w-1/3" : "w-1/5"
                    }`} />
                    <div className="h-3 rounded-full bg-slate-700 flex-1" />
                </div>
            ))}
        </div>
    );
};

export default Skeleton;