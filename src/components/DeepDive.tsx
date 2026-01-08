import React from 'react';

interface DeepDiveProps {
  title?: string;
  description?: string;
  imageUrl?: string;
  children?: React.ReactNode;
  className?: string;
}

const DeepDive: React.FC<DeepDiveProps> = ({
  title = 'Deep Dive',
  description = 'Explore the details',
  imageUrl,
  children,
  className = '',
}) => {
  return (
    <div className={`rounded-lg border border-gray-200 p-6 bg-white shadow-sm ${className}`}>
      {imageUrl && (
        <div className="mb-4 overflow-hidden rounded-md">
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-48 object-cover"
          />
        </div>
      )}
      
      <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
      
      {description && (
        <p className="text-gray-600 mb-4">{description}</p>
      )}
      
      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </div>
  );
};

export default DeepDive;
