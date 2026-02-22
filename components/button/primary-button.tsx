import Link from "next/link";
import React from "react";

type Props = {
  href?: string;
  title: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

const PrimaryButton = ({
  onClick,
  href,
  title,
  className = "",
  type = "button",
}: Props) => {
  const content = (
    <span
      className={`${className}  relative inline-flex items-center justify-center px-4 py-2 overflow-hidden font-medium text-white transition duration-300 ease-out  bg-primarymain rounded-md  group`}
    >
      <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-secondarymain group-hover:translate-x-0 ease">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          ></path>
        </svg>
      </span>

      <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease text-sm">
        {title}
      </span>

      <span className="relative invisible">{title}</span>
    </span>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return (
    <button
      onClick={onClick}
      type={type}
      className="outline-none cursor-pointer"
    >
      {content}
    </button>
  );
};

export default PrimaryButton;
