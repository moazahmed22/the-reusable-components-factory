type ButtonProps = {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
};

export const Button = ({
  variant = "primary",
  size = "md",
  icon,
  disabled,
  onClick,
  children,
}: ButtonProps) => {
  const base = "rounded font-semibold transition";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-black",
    danger: "bg-red-500 hover:bg-red-600 text-white",
  };
  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        disabled && "opacity-50 cursor-not-allowed"
      } hover:cursor-pointer`}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};
