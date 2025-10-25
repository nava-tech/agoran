import React from 'react';

interface AvatarProps {
  username: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  username,
  src,
  size = 'md',
  className = ''
}) => {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getColorFromString = (str: string) => {
    const colors = [
      'from-primary-400 to-primary-600',
      'from-secondary-400 to-secondary-600',
      'from-accent-400 to-accent-600',
      'from-success-400 to-success-600',
      'from-pink-400 to-pink-600',
      'from-purple-400 to-purple-600',
      'from-indigo-400 to-indigo-600',
      'from-cyan-400 to-cyan-600',
    ];

    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${sizes[size]} rounded-full overflow-hidden ${className}`}>
      {src ? (
        <img
          src={src}
          alt={username}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${getColorFromString(username)} text-white font-semibold`}>
          {getInitials(username)}
        </div>
      )}
    </div>
  );
};

export default Avatar;
