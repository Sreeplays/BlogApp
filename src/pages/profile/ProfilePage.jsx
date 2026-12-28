import React from "react";
import MainLayout from "../../components/MainLayout";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../../services/index/users";
import { userLogout } from "../../store/actions/userActions";
import ProfilePictureConst from "../../components/ProfilePictureConst";
import ErrorHandler from "../../components/ErrorHandler";

const ProfilePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userState = useSelector((state) => state.user);
  const token = userState.userInfo?.token;

  const logoutHandler = () => {
    dispatch(userLogout());
    toast.success("You're logged out 👍");
    navigate("/");
  };

  const {
    data: profileData,
    isLoading: profileIsLoading,
    isError: profileIsError,
    error: profileError,
  } = useQuery({
    queryFn: () => getUserProfile({ token }),
    queryKey: ["profile"],
    enabled: Boolean(token),
  });

  const { register } = useForm({
    defaultValues: {
      name: "",
      email: "",
    },
    values: {
      name: profileIsLoading ? "" : profileData?.name ?? "",
      email: profileIsLoading ? "" : profileData?.email ?? "",
    },
  });

  return (
    <MainLayout>
      <section className="container mx-auto px-5 py-10 min-h-[550px]">
        <div className="w-full max-w-sm mx-auto">
          {profileIsError && (
            <div className="mb-6">
              <ErrorHandler
                message={profileError?.message || "Could not load your profile."}
              />
            </div>
          )}
          <ProfilePictureConst avatar={profileData?.avatar} />
          <form>
            <div className="flex flex-row justify-center items-center mb-6 w-full">
              <label
                htmlFor="name"
                className="block font-bold text-[#323233] pt-3 px-5"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                disabled
                placeholder="Your name"
                {...register("name")}
                className="font-semibold placeholder:text-[#5b5c5c] text-dark-hard px-5 py-4 mt-4 outline-none rounded-lg shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)]"
              />
            </div>
            <div className="flex flex-row justify-center items-center mb-6 w-full">
              <label
                htmlFor="email"
                className="block font-bold text-[#323233] mt-2 pt-2 px-5"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                disabled
                placeholder="Your email"
                {...register("email")}
                className="font-semibold placeholder:text-[#5b5c5c] text-dark-hard px-5 py-4 mt-4 outline-none rounded-lg shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)]"
              />
            </div>
          </form>
          <div className="flex flex-row justify-center items-center gap-x-4 ml-8">
            <button
              type="button"
              className="px-4 py-2 border border-red-500 text-red-500 hover:transition-all hover:scale-105 hover:duration-150 text-sm rounded-lg text-center hover:bg-red-500 hover:text-white hover:font-bold"
              onClick={logoutHandler}
            >
              Logout
            </button>
            <button
              type="button"
              className="px-4 py-2 border border-dark-soft text-dark-soft hover:transition-all hover:scale-105 hover:duration-150 text-sm rounded-lg text-center hover:bg-dark-soft hover:text-white hover:font-bold"
              onClick={() => navigate("/update_profile")}
            >
              Update
            </button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default ProfilePage;
