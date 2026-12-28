import React, { useState } from "react";

const CommentsForm = ({
  btnLabel,
  formSubmitHandler,
  formCancelHandler = null,
  initialText = "",
}) => {
  const [value, setValue] = useState(initialText);

  const submitHandler = (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    formSubmitHandler(trimmed);
    setValue("");
  };

  return (
    <form onSubmit={submitHandler}>
      <div className="flex flex-col justify-end items-end rounded-lg p-1 md:pr-2">
        <textarea
          rows={5}
          className="text-black text-xs md:text-base bg-transparent w-full border border-gray-200 focus:outline-blue-500 max-h-[250px] rounded-lg placeholder:text-xs placeholder:px-1 md:placeholder:text-base px-3 py-4"
          placeholder="Comment..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <div className="flex flex-col-reverse gap-y-2 gap-x-2 min-[520px]:flex-row">
          {formCancelHandler && (
            <button
              type="button"
              className="border border-red-500 text-red-500 md:py-2.5 md:px-6 py-1 px-3 rounded-lg mb-4 mt-2"
              onClick={formCancelHandler}
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={!value.trim()}
            className="bg-primary text-white md:py-2.5 md:px-6 py-1 px-3 rounded-lg mb-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {btnLabel}
          </button>
        </div>
      </div>
    </form>
  );
};

export default CommentsForm;
