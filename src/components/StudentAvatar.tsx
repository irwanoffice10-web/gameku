import React, { useEffect, useState } from 'react';
import { resolveStudentPhotoUrl } from '../utils/security';

interface StudentAvatarProps {
  name: string;
  foto?: string;
  className?: string;
  textClassName?: string;
}

export const StudentAvatar: React.FC<StudentAvatarProps> = ({
  name,
  foto,
  className = 'w-10 h-10 rounded-full',
  textClassName = 'text-xs',
}) => {
  const src = resolveStudentPhotoUrl(foto);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const initials = (name || 'S')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0] || '')
    .join('')
    .toUpperCase();

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${className} object-cover shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${className} bg-[#1B4332] text-[#FDE68A] font-display font-bold flex items-center justify-center shrink-0 ${textClassName}`}
    >
      {initials}
    </div>
  );
};
