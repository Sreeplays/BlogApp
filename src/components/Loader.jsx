import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="120px"
        height="120px"
        viewBox="0 0 100 100"
        aria-label="Loading"
      >
        <path
          d="M 50,50 L 33,60.5 a 20 20 -210 1 1 34,0 z"
          fill="#c0c0c0"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 50 50"
            to="360 50 50"
            dur="1.2s"
            repeatCount="indefinite"
          />
        </path>
        <circle cx="50" cy="50" r="16" fill="#424242" />
      </svg>
    </div>
  );
};

export default Loader;