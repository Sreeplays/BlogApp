import React, { useState } from "react";

const CommentsForm = ({
  btnLabel,
  formSubmitHandler,
  formCancelHandler = null,
  initialText = "",
  loading = false,
}) => {
  const [value, setValue] = useState(initialText);

  const submitHandler = (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || loading) return;
    formSubmitHandler(trimmed);
    setValue("");
  };

  return (
    <form onSubmit={submitHandler}>
      <div className="flex flex-col justify-end items-end rounded-lg p-1 md:pr-2">
        <textarea
          rows={4}
          className="text-black text-xs md:text-base bg-white w-full border border-gray-200 focus:outline-primary max-h-[250px] rounded-lg placeholder:text-xs placeholder:px-1 md:placeholder:text-base px-3 py-3"
          placeholder="Write a comment..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <div className="flex flex-col-reverse gap-y-2 gap-x-2 min-[520px]:flex-row">
          {formCancelHandler && (
            <button
              type="button"
              disabled={loading}
              className="border border-red-500 text-red-500 md:py-2 md:px-5 py-1.5 px-3 rounded-lg mb-2 mt-2 disabled:opacity-60"
              onClick={formCancelHandler}
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={!value.trim() || loading}
            className="bg-primary text-white md:py-2 md:px-5 py-1.5 px-3 rounded-lg mb-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {btnLabel}
          </button>
        </div>
      </div>
    </form>
  );
};

export default CommentsForm;
