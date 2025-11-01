type CardProps = {
  image?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export const Card = ({ image, title, description, children }: CardProps) => (
  <div className="w-64 border rounded-lg shadow hover:cursor-pointer p-5 group hover:bg-gray-100 hover:shadow-lg transition overflow-hidden">
    {image && (
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover blur-lg group-hover:blur-none transition duration-500 ease-in-out"
      />
    )}
    <div className="mt-2">
      <h2 className="text-xl font-semibold mb-1">{title}</h2>
      {description && <p className="text-gray-600 mb-3">{description}</p>}
      {children}
    </div>
  </div>
);
