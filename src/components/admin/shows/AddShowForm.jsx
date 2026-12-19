import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { FaSave } from "react-icons/fa";
import toast from "react-hot-toast";
import Spinners from "../../shared/Spinners";
import {
    addShowFromDashboard,
    updateShowFromDashboard,
    fetchCategories,
} from "../../../store/actions";

const AddShowForm = ({ setOpen, show, update }) => {
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    const [loader, setLoader] = useState(false);

    const categories = useSelector(
        (state) => state.performances.categories
    );

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        getFieldState,
        formState: { errors },
    } = useForm({
        mode: "onTouched",
        defaultValues: {
            showName: "",
            duration: "",
            description: "",
            categoryId: "",
        },
    });

    // Zajednički stilovi polja
    const inputStyle = `
        w-full rounded-lg border px-4 py-3
        bg-theatre-bg text-slate-100
        text-sm font-medium font-montserrat
        placeholder:text-slate-400
        outline-none transition-colors duration-200
        focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20
        [color-scheme:dark]
    `;

    const labelStyle =
        "block text-sm font-semibold text-slate-200 mb-2";

    const errorStyle =
        "text-sm font-medium text-red-400 mt-1.5";

    const fieldBorder = (field) =>
        errors[field]
            ? "border-red-500"
            : "border-slate-600 hover:border-slate-500";

    // Dohvaćanje kategorija
    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    // Početne vrijednosti obrasca
    useEffect(() => {
        reset({
            showName: update ? show?.showName || "" : "",
            duration: update ? show?.duration ?? "" : "",
            description: update ? show?.description || "" : "",
            categoryId: "",
        });
    }, [update, show, reset]);

    // Postavljanje postojeće kategorije
    useEffect(() => {
        if (!update || !show || !categories?.length) return;
        if (getFieldState("categoryId").isDirty) return;

        const selectedCategory = categories.find(
            (category) => category.categoryName === show.categoryName
        );

        if (selectedCategory) {
            setValue(
                "categoryId",
                String(selectedCategory.categoryId),
                { shouldValidate: true }
            );
        }
    }, [update, show, categories, setValue, getFieldState]);

    // Spremanje predstave
    const saveShowHandler = (data) => {
        if (loader) return;

        const requestedPage = Number(searchParams.get("page"));

        const currentPage =
            Number.isSafeInteger(requestedPage) && requestedPage > 0
                ? requestedPage - 1
                : 0;

        const queryString = new URLSearchParams({
            pageNumber: String(currentPage),
        }).toString();

        const showData = {
            ...data,
            showName: data.showName.trim(),
            description: data.description.trim(),
        };

        if (!update) {
            dispatch(
                addShowFromDashboard(
                    showData,
                    toast,
                    reset,
                    setLoader,
                    setOpen,
                    queryString
                )
            );
        } else {
            dispatch(
                updateShowFromDashboard(
                    { ...showData, showId: show.id },
                    toast,
                    reset,
                    setLoader,
                    setOpen,
                    queryString
                )
            );
        }
    };

    return (
        <form
            onSubmit={handleSubmit(saveShowHandler)}
            className="space-y-6 py-6 font-montserrat"
            noValidate
        >
            {/* Naziv predstave */}
            <div>
                <label htmlFor="showName" className={labelStyle}>
                    Naziv predstave
                </label>
                <input
                    id="showName"
                    type="text"
                    placeholder="Unesite naziv predstave"
                    className={`${inputStyle} ${fieldBorder("showName")}`}
                    {...register("showName", {
                        required: "Naziv predstave je obavezan.",
                        validate: (value) =>
                            value.trim().length > 0 ||
                            "Unesite ispravan naziv predstave.",
                    })}
                />
                {errors.showName && (
                    <p className={errorStyle}>
                        {errors.showName.message}
                    </p>
                )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Trajanje */}
                <div>
                    <label htmlFor="duration" className={labelStyle}>
                        Trajanje (minute)
                    </label>
                    <input
                        id="duration"
                        type="number"
                        min={1}
                        max={360}
                        step={1}
                        placeholder="Unesite trajanje"
                        className={`${inputStyle} ${fieldBorder("duration")}`}
                        {...register("duration", {
                            required: "Trajanje je obavezno.",
                            min: {
                                value: 1,
                                message: "Minimalno trajanje je 1 minuta.",
                            },
                            max: {
                                value: 360,
                                message: "Maksimalno trajanje je 360 minuta.",
                            },
                            validate: (value) =>
                                /^\d+$/.test(value) ||
                                "Trajanje mora biti cijeli broj.",
                        })}
                    />
                    {errors.duration && (
                        <p className={errorStyle}>
                            {errors.duration.message}
                        </p>
                    )}
                </div>

                {/* Kategorija */}
                <div>
                    <label htmlFor="categoryId" className={labelStyle}>
                        Kategorija
                    </label>
                    <select
                        id="categoryId"
                        className={`${inputStyle} ${fieldBorder("categoryId")} cursor-pointer`}
                        {...register("categoryId", {
                            required: "Odaberite kategoriju.",
                        })}
                    >
                        <option value="">
                            Odaberite kategoriju
                        </option>

                        {categories?.map((category) => (
                            <option
                                key={category.categoryId}
                                value={category.categoryId}
                                className="bg-theatre-surface text-slate-100"
                            >
                                {category.categoryName}
                            </option>
                        ))}
                    </select>
                    {errors.categoryId && (
                        <p className={errorStyle}>
                            {errors.categoryId.message}
                        </p>
                    )}
                </div>
            </div>

            {/* Opis predstave */}
            <div>
                <label htmlFor="description" className={labelStyle}>
                    Opis predstave
                </label>
                <textarea
                    id="description"
                    rows={8}
                    placeholder="Unesite opis predstave"
                    className={`${inputStyle} ${fieldBorder("description")} min-h-[180px] resize-y leading-7`}
                    {...register("description", {
                        required: "Opis predstave je obavezan.",
                        validate: (value) =>
                            value.trim().length > 0 ||
                            "Unesite ispravan opis predstave.",
                    })}
                />
                {errors.description && (
                    <p className={errorStyle}>
                        {errors.description.message}
                    </p>
                )}
            </div>

            {/* Gumbi */}
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-6 border-t border-theatre-border">
                <button
                    type="button"
                    disabled={loader}
                    onClick={() => setOpen(false)}
                    className="px-5 py-2.5 rounded-lg border border-slate-600 text-slate-200 text-sm font-semibold hover:bg-theatre-hover hover:text-white transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Odustani
                </button>

                <button
                    type="submit"
                    disabled={loader}
                    className="flex items-center justify-center gap-2 bg-theatre-primary hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-5 rounded-lg shadow-sm transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loader ? (
                        <>
                            <Spinners />
                            Spremanje...
                        </>
                    ) : (
                        <>
                            <FaSave size={16} />
                            {update
                                ? "Ažuriraj predstavu"
                                : "Dodaj predstavu"}
                        </>
                    )}
                </button>
            </div>
        </form>
    );
};

export default AddShowForm;