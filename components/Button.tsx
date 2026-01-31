"use client";

import Image from "next/image";
import Link from "next/link";

type ButtonProps = {
  type?: "button" | "submit";
  title: string;
  icon?: string;
  variant: string;
  full?: boolean;

  // NEW
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
};

const Button = ({
  type = "button",
  title,
  icon,
  variant,
  full,
  href,
  onClick,
  disabled,
}: ButtonProps) => {
  const classes = `flexCenter gap-3 rounded-full border ${variant} ${
    full ? "w-full" : ""
  } ${disabled ? "opacity-60 cursor-not-allowed" : ""}`;

  // If href exists → behave like a Link button
  if (href) {
    return (
      <Link href={href} className={classes}>
        {icon && <Image src={icon} alt={title} width={24} height={24} />}
        <span className="bold-16 whitespace-nowrap cursor-pointer">{title}</span>
      </Link>
    );
  }

  // Normal button with onClick
  return (
    <button className={classes} type={type} onClick={onClick} disabled={disabled}>
      {icon && <Image src={icon} alt={title} width={24} height={24} />}
      <span className="bold-16 whitespace-nowrap cursor-pointer">{title}</span>
    </button>
  );
};

export default Button;
