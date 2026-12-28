import React from "react";

const ErrorHandler = ({ message }) => {
  return (
    <div
      role="alert"
      className="text-red-800 border border-red-200 bg-red-100 rounded-lg text-sm mx-auto px-4 py-3 max-w-md text-center w-full"
    >
      <p>{message}</p>
    </div>
  );
};

export default ErrorHandler;
