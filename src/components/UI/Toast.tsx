type ToastProps = {
  type?: "success" | "error" | "info";
  message: string;
};

export const Toast = ({ type = "info", message }: ToastProps) => {
  const colors = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-blue-500",
  };
  return (
    <div className={`${colors[type]} text-white px-4 py-2 rounded shadow absolute top-4 right-4`}>
      {message}
    </div>
  );
};
