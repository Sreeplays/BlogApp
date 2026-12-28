import React from "react";
import MainLayout from "../../components/MainLayout";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUserProfile, updateUserProfile } from "../../services/index/users";
import ProfilePicture from "../../components/ProfilePicture";
import { userActions } from "../../store/reducer/userReducers";
import { BiSolidArrowFromRight } from "react-icons/bi";
import ErrorHandler from "../../components/ErrorHandler";

const UpdateProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const userState = useSelector((state) => state.user);
  const token = userState.userInfo?.token;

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

  const { mutate, isPending: updateIsPending } = useMutation({
    mutationFn: ({ name, email, password }) =>
      updateUserProfile({
        token,
        userData: password ? { name, email, password } : { name, email },
      }),
    onSuccess: (data) => {
      dispatch(userActions.setUserInfo(data));
      localStorage.setItem("account", JSON.stringify(data));
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success(`${data?.name || "Your"}'s profile updated successfully`);
      navigate("/profile");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    values: {
      name: profileIsLoading ? "" : profileData?.name ?? "",
      email: profileIsLoading ? "" : profileData?.email ?? "",
      password: "",
    },
    mode: "onChange",
  });

  const submitHandler = (data) => {
    const { name, email, password } = data;
    mutate({ name, email, password });
  };

  return (
    <MainLayout>
      <section className="container mx-auto px-5 py-10">
        <div className="w-full max-w-sm mx-auto">
          <Link
            to="/profile"
            className="inline-block text-xs text-dark-hard hover:underline font-bold mb-4"
            aria-label="Back to profile"
          >
            <BiSolidArrowFromRight className="w-6 h-6" />
          </Link>
          {profileIsError && (
            <div className="mb-6">
              <ErrorHandler
                message={profileError?.message || "Could not load your profile."}
              />
            </div>
          )}
          <ProfilePicture avatar={profileData?.avatar} />
          <form onSubmit={handleSubmit(submitHandler)}>
            <div className="flex flex-col mb-4 w-full mt-4">
              <div className="flex flex-row justify-center items-center w-full">
                <label
                  htmlFor="name"
                  className="block font-bold text-[#323233] pt-3 px-5 w-28"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter your name"
                  {...register("name", {
                    minLength: {
                      value: 3,
                      message: "At least three characters are needed",
                    },
                    required: {
                      value: true,
                      message: "Please fill out this field!",
                    },
                  })}
                  className={`flex-1 font-semibold placeholder:text-[#5b5c5c] text-dark-hard px-5 py-4 mt-4 outline-none rounded-lg border focus:border-[#2c2c2c] ${
                    errors.name ? "border-red-500" : "border-[#2c2c2c]"
                  } shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)]`}
                />
              </div>
              {errors.name?.message && (
                <p className="text-red-500 text-xs mt-1 text-right">{errors.name.message}</p>
              )}
            </div>
            <div className="flex flex-col mb-4 w-full">
              <div className="flex flex-row justify-center items-center w-full">
                <label
                  htmlFor="email"
                  className="block font-bold text-[#323233] mt-2 pt-2 px-5 w-28"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  {...register("email", {
                    required: {
                      value: true,
                      message: "Please fill out this field!",
                    },
                    pattern: {
                      value:
                        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                      message: "Please enter a valid email",
                    },
                  })}
                  className={`flex-1 font-semibold placeholder:text-[#5b5c5c] text-dark-hard px-5 py-4 mt-4 outline-none rounded-lg border focus:border-[#2c2c2c] ${
                    errors.email ? "border-red-500" : "border-[#2c2c2c]"
                  } shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)]`}
                />
              </div>
              {errors.email?.message && (
                <p className="text-red-500 text-xs mt-1 text-right">{errors.email.message}</p>
              )}
            </div>
            <div className="flex flex-col mb-4 w-full">
              <div className="flex flex-row justify-center items-center w-full">
                <label
                  htmlFor="password"
                  className="block font-bold text-[#323233] mt-2 pt-2 px-4 text-sm w-28"
                >
                  New Pass
                </label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter new password (optional)"
                  {...register("password", {
                    validate: (value) =>
                      !value ||
                      value.length >= 8 ||
                      "Password should have at least 8 characters",
                  })}
                  className={`flex-1 font-semibold placeholder:text-[#5b5c5c] text-dark-hard px-5 py-4 mt-4 outline-none rounded-lg border focus:border-[#2c2c2c] ${
                    errors.password ? "border-red-500" : "border-[#2c2c2c]"
                  } shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)]`}
                />
              </div>
              {errors.password?.message && (
                <p className="text-red-500 text-xs mt-1 text-right">{errors.password.message}</p>
              )}
            </div>
            <div className="group relative w-full mt-6">
              <div className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 blur-sm opacity-75 group-hover:opacity-100 transition duration-700" />
              <button
                type="submit"
                disabled={!isValid || updateIsPending}
                className="relative w-full px-8 py-4 text-white bg-[#0D2436] rounded-xl font-bold text-base disabled:opacity-60 disabled:cursor-not-allowed z-10"
              >
                {updateIsPending ? "Updating..." : "Update"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </MainLayout>
  );
};

export default UpdateProfile;
