type InputProps = {
  label?: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  success?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const Input = ({
  label,
  value,
  placeholder,
  required,
  disabled,
  error,
  success,
  onChange,
}: InputProps) => (
  <div className="flex flex-col space-y-1">
    {label && (
      <label className="font-medium text-sm">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
    )}
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={`border rounded p-2 focus:outline-none ${
        error
          ? "border-red-500"
          : success
          ? "border-green-500"
          : "border-gray-300"
      }`}
    />
    {error && <span className="text-red-500 text-xs">{error}</span>}
    {success && <span className="text-green-500 text-xs">{success}</span>}
  </div>
);
