import React, { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { stables } from "../constants";
import { createPortal } from "react-dom";
import CropPic from "./cropEasy/cropPic";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userActions } from "../store/reducer/userReducers";
import { updateUserProfilePicture } from "../services/index/users";
import ConfirmationModal from "./ConfirmationModal";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const ProfilePicture = ({ avatar }) => {
  const userState = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [openCropper, setopenCropper] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    return () => {
      if (photo?.url) {
        URL.revokeObjectURL(photo.url);
      }
    };
  }, [photo]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Please select a JPEG, PNG, or WebP image.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      toast.error("Image must be smaller than 5 MB.");
      return;
    }

    setPhoto({ url: URL.createObjectURL(file), file });
    setopenCropper(true);
  };

  const { mutate, isPending } = useMutation({
    mutationFn: ({ token, formData }) =>
      updateUserProfilePicture({ token, formData }),
    onSuccess: (data) => {
      dispatch(userActions.setUserInfo(data));
      localStorage.setItem("account", JSON.stringify(data));
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success(`${data?.name || "Your"}'s avatar removed successfully`);
      navigate("/profile");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleDeleteImage = () => {
    setShowModal(false);
    const formData = new FormData();
    formData.append("profilePicture", "");
    mutate({ token: userState.userInfo?.token, formData });
  };

  const cancelDelete = () => {
    setShowModal(false);
  };

  const portalRoot = document.getElementById("portal");
  const modalRoot = document.getElementById("confirmationModal");

  return (
    <>
      {openCropper &&
        portalRoot &&
        createPortal(
          <CropPic photo={photo} setopenCropper={setopenCropper} />,
          portalRoot
        )}
      {modalRoot &&
        createPortal(
          <ConfirmationModal
            title="Delete Profile Picture"
            message="Are you sure you want to delete your profile picture?"
            onCancel={cancelDelete}
            onConfirm={handleDeleteImage}
            isOpen={showModal}
          />,
          modalRoot
        )}
      <div className="w-full flex flex-row justify-center items-center gap-x-6">
        <p className="text-base font-bold">Photo:</p>
        <div className="relative w-20 h-20 rounded-full outline outline-offset-2 outline-1 outline-primary overflow-hidden">
          <label
            htmlFor="profilePicture"
            className="rounded-full absolute inset-0 cursor-pointer bg-transparent"
          >
            {avatar ? (
              <img
                src={stables.PROFILE_PIC_DEFAULT_URL + avatar}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-blue-50/50 flex justify-center items-center">
                <FaUserCircle className="w-10 h-10" />
              </div>
            )}
          </label>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            id="profilePicture"
            onChange={handleFileChange}
          />
        </div>
        {avatar && (
          <button
            type="button"
            className="border border-red-500 text-red-500 rounded-lg py-1.5 px-3 mt-2 text-xs justify-center items-center disabled:opacity-60 disabled:cursor-not-allowed"
            onClick={() => setShowModal(true)}
            disabled={isPending}
          >
            Delete
          </button>
        )}
      </div>
    </>
  );
};

export default ProfilePicture;
