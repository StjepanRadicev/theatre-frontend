import React, { useRef, useState } from 'react'
import { FaCloudUploadAlt } from 'react-icons/fa'
import Spinners from '../../shared/Spinners';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { deletePerformanceImageFromDashboard, updateProductImageFromDashboard } from '../../../store/actions';
import { useSearchParams } from "react-router-dom";

const ImageUploadForm = ({ setOpen, performance }) => {
    const [loader, setLoader] = useState(false);
    const fileInputRef = useRef();
    const [previewImage, setPreviewImage] = useState(performance?.image || null);
    const [selectedFile, setSelectedFile] = useState(null);
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

    const { user } = useSelector((state) => state.auth);
    const isAdmin = user && user?.roles?.includes("ROLE_ADMIN");

    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
    
    const onHandleImageChange = (e) => {
        const file = e.target.files[0];

        if (file && file.size > MAX_FILE_SIZE) {
            toast.error("Fotografija ne smije biti veća od 5 MB.");
            setSelectedFile(null);
            setPreviewImage(null);

            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }

            return;
        }

        if (file && ["image/jpeg", "image/jpg", "image/png"].includes(file.type)) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result);
            };
            reader.readAsDataURL(file);
            setSelectedFile(file);
        } else {
            toast.error("Please select a valid image file (.jpeg, .jpg, .png)");
            setPreviewImage(null);
            setSelectedFile(null);
        }

    };

    const handleDeleteImage = () => {

        if (!performance?.image) {
            toast.error("Izvedba nema spremljenu fotografiju.");
            return;
        }

        const currentPage = Number(searchParams.get("page") || 1);

        const params = new URLSearchParams();
        params.set("pageNumber", String(currentPage - 1));

        setOpenDeleteDialog(false);

        dispatch(
            deletePerformanceImageFromDashboard(
                performance.id,
                toast,
                setLoader,
                setOpen,
                params.toString()
            )
        );
    };

    const addNewImageHandler = async (event) => {
        event.preventDefault();
        if (!selectedFile) {
            toast.error("Please select an image before saving.");
            return;
        }

        const formData = new FormData();
        formData.append("image", selectedFile);

        const currentPage = Number(searchParams.get("page") || 1);

        const params = new URLSearchParams();
        params.set("pageNumber", String(currentPage - 1));

        dispatch(
            updateProductImageFromDashboard(
                formData,
                performance.id,
                toast,
                setLoader,
                setOpen,
                isAdmin,
                params.toString()
            )
        );
    };

    const handleClearImage = () => {
        setPreviewImage(performance?.image || null);
        setSelectedFile(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };
    
  return (
    <div className='py-5 relative h-full'>
        <form className='space-y-4' onSubmit={addNewImageHandler}>
            <div className='flex flex-col gap-4 w-full'>
                <label className='flex items-center gap-2 cursor-pointer text-custom-blue border border-dashed border-custom-blue rounded-md p-3 w-full justify-center'>
                    <FaCloudUploadAlt size={24}/>
                    <span>Učitaj fotografiju za izvedbu</span>
                    <input 
                        type='file'
                        ref={fileInputRef}
                        onChange={onHandleImageChange}
                        className='hidden'
                        accept='.jpeg, .jpg, .png'/>
                </label>

                {previewImage && (
                    <div>
                        <img
                            src={previewImage}
                            alt="Pregled fotografije"
                            className="h-60 rounded-md mb-2"
                        />

                        <div className="flex gap-2">

                            {selectedFile && (
                                <Button
                                    type="button"
                                    variant="outlined"
                                    color="secondary"
                                    disabled={loader}
                                    onClick={handleClearImage}
                                >
                                    Očisti odabir
                                </Button>
                            )}

                            {performance?.image && !selectedFile && (
                                <Button
                                    type="button"
                                    variant="outlined"
                                    color="error"
                                    disabled={loader}
                                    onClick={() => setOpenDeleteDialog(true)}
                                >
                                    Obriši fotografiju
                                </Button>
                            )}

                        </div>
                    </div>
                )}
            </div>

            <div className='flex w-full justify-between items-center absolute bottom-14'>
            <Button disabled={loader}
                    onClick={() => setOpen(false)}
                    variant='outlined'
                    className='text-white py-[10px] px-4 text-sm font-medium'>
                Izlaz
            </Button>

            <Button
                disabled={loader}
                type='submit'
                variant='contained'
                color='primary'
                className='bg-custom-blue text-white  py-[10px] px-4 text-sm font-medium'>
                {loader ? (
                    <div className='flex gap-2 items-center'>
                        <Spinners /> Učitavanje...
                    </div>
                ) : (
                    "Ažuriraj"
                )}
            </Button>
        </div>
        </form>
        <Dialog
            open={openDeleteDialog}
            onClose={() => {
                if (!loader) setOpenDeleteDialog(false);
            }}
            maxWidth="xs"
            fullWidth
        >
            <DialogTitle sx={{ fontWeight: 600 }}>
                Brisanje fotografije
            </DialogTitle>

            <DialogContent>
                <DialogContentText>
                    Jeste li sigurni da želite trajno obrisati
                    fotografiju ove izvedbe?
                    Ovu radnju nije moguće poništiti.
                </DialogContentText>
            </DialogContent>

            <DialogActions sx={{ padding: 2, gap: 1 }}>
                <Button
                    variant="outlined"
                    disabled={loader}
                    onClick={() => setOpenDeleteDialog(false)}
                >
                    Odustani
                </Button>

                <Button
                    variant="contained"
                    color="error"
                    disabled={loader}
                    onClick={handleDeleteImage}
                >
                    {loader ? (
                        <>
                            <Spinners />
                            Brisanje...
                        </>
                    ) : (
                        "Obriši fotografiju"
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    </div>
  )
}

export default ImageUploadForm