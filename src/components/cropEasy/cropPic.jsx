import React, { useState } from "react";
import Cropper from "react-easy-crop";
import getCroppedImg from "./cropImage";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { updateUserProfilePicture } from "../../services/index/users";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userActions } from "../../store/reducer/userReducers";

const CropPic = ({ photo, setopenCropper }) => {
  const userState = useSelector((state) => state.user);
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [crop, setcrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedPixels, setCroppedPixels] = useState(null);

  const handleCropComplete = (_, completedCropPixels) => {
    setCroppedPixels(completedCropPixels);
  };

  const { mutate, isPending } = useMutation({
    mutationFn: ({ token, formData }) =>
      updateUserProfilePicture({ token, formData }),
    onSuccess: (data) => {
      dispatch(userActions.setUserInfo(data));
      localStorage.setItem("account", JSON.stringify(data));
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success(`${data?.name || "Your"}'s avatar updated successfully`);
      setopenCropper(false);
      navigate("/profile");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleCroppedImage = async () => {
    if (!croppedPixels) {
      toast.error("Please wait for the crop area to finish loading.");
      return;
    }

    try {
      const originalType = photo?.file?.type || "image/jpeg";
      const validTypes = ["image/jpeg", "image/png", "image/webp"];
      const fileType = validTypes.includes(originalType)
        ? originalType
        : "image/jpeg";

      const croppedImage = await getCroppedImg(
        photo?.url,
        croppedPixels,
        0,
        { horizontal: false, vertical: false },
        fileType
      );

      const ext = fileType.split("/")[1];
      const fileName = photo?.file?.name || `cropped.${ext}`;
      const file = new File([croppedImage.file], fileName, {
        type: fileType,
      });

      const formData = new FormData();
      formData.append("profilePicture", file);

      mutate({ token: userState.userInfo?.token, formData });
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="fixed z-[1000] inset-0 bg-black/50 flex justify-center p-5 overflow-auto">
      <div className="bg-white h-fit w-full sm:max-w-[350px] p-5 rounded-lg">
        <h2 className="font-bold text-dark-hard mb-3">Edit Profile Picture</h2>
        <div className="relative w-full aspect-square rounded-lg overflow-hidden">
          <Cropper
            image={photo?.url}
            aspect={1}
            zoom={zoom}
            crop={crop}
            onZoomChange={setZoom}
            onCropChange={setcrop}
            onCropComplete={handleCropComplete}
          />
        </div>
        <div>
          <label
            htmlFor="zoomRange"
            className="block mt-3 mb-1 text-gray-900 text-sm font-medium"
          >
            Zoom {`${Math.round(zoom * 100)}%`}
          </label>
          <input
            type="range"
            id="zoomRange"
            className="w-full bg-gray-200 h-1.5 mb-6 rounded-full appearance-none cursor-pointer accent-primary"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
          />
        </div>
        <div className="flex justify-between flex-wrap gap-2">
          <button
            type="button"
            disabled={isPending}
            onClick={() => setopenCropper(false)}
            className="px-4 py-2 text-red-500 border border-red-500 mb-2 disabled:opacity-65 text-sm rounded-lg hover:bg-red-500 hover:font-bold hover:text-white hover:transition-colors hover:duration-300"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={handleCroppedImage}
            className="px-4 py-2 text-dark-soft border border-dark-soft mb-2 disabled:opacity-65 text-sm rounded-lg hover:bg-dark-soft hover:font-bold hover:text-white hover:transition-colors hover:duration-300"
          >
            {isPending ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CropPic;
