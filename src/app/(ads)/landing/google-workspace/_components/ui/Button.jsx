"use client";
import Image from 'next/image';


export default function ContactButton({
  variant = 'green',
  size = 'default',
  text = 'Contact Sales',
  iconSrc = '/ads/whatsapp.png',
  iconAlt = 'WhatsApp',
  iconSize = 28,
  className = '',
  onClick = () => window.open("https://wa.me/9779815111199", "_blank"),
  iconClassName = 'size-4 md:w-7 md:h-7',
  href,

}) {
  const variants = {
    green: {
      border: 'border-green-500',
      text: 'text-green-600',
      bg: 'bg-green-50',
      hover: 'hover:bg-green-100',
    },
    solidPink: {
      bg: 'bg-[#F25277]',
      text: 'text-white',
      border: 'border-transparent',
      hover: 'hover:bg-[#d93e66]',        // darker pink
    },
    pink: {
      bg: 'bg-[#fce4eb]',
      border: 'border-[#F25277]',
      text: 'text-pink-600',
      hover: 'hover:bg-pink-100',
    },
    default: {
      border: 'border-black-300',
      text: 'text-gray-700',
      bg: 'bg-white',
      hover: 'hover:bg-gray-100',
    },
    solidBlue: {
      bg: 'bg-blue-500',
      text: 'text-white',
      border: 'border-transparent',
      hover: 'hover:bg-[#1a73e8]',        // darker blue
    },
  };

  const styles = {
    default: {
      padding: 'px-3 py-2 sm:px-4 sm:py-2 md:px-6 3xl:py-3',
      radius: 'rounded-md sm:rounded-lg md:rounded-xl',
      font: 'text-xs sm:text-sm md:text-base',
      gap: 'gap-1.5 sm:gap-2 md:gap-2.5',
      icon: iconSize ?? 28,
      minWidth: '',
    },

    pill: {
      padding: 'px-5 py-2',
      radius: 'rounded-full',
      font: 'text-sm',
      gap: 'gap-2',
      icon: iconSize ?? 30,
      minWidth: 'min-w-[130px]',
    },
    big: {
      padding: 'px-5 py-2',
      radius: 'rounded-full',
      font: 'text-base',
      gap: 'gap-2',
      icon: iconSize ?? 20,
      minWidth: 'min-w-[130px]',
    },

    mobilefriendly: {
      padding: 'px-4 py-2! sm:px-4 sm:py-2 md:px-6 3xl:py-3',
      radius: 'rounded-md sm:rounded-lg md:rounded-xl',
      font: 'text-sm md:text-base',
      gap: 'gap-1.5 sm:gap-2 md:gap-2.5',
      icon: iconSize ?? 28,
      minWidth: '',
    }
  };

  const style = variants[variant];
  const sz = styles[size];

  return (
    <a href={href || "#"}>
      <button
        className={`
        flex items-center justify-center cursor-pointer 
        ${sz.gap}
        border ${style.border}
        ${sz.padding}
        ${sz.radius}
        ${style.text} ${sz.font} font-medium
        ${style.bg} ${style.hover}
        transition-colors duration-200
        ${sz.minWidth || ''}
        whitespace-nowrap              
        font-helvetica-display
        w-full
        ${className}
      `}
        onClick={onClick}
      >
        {iconSrc && (
          <Image
            src={iconSrc}
            alt={iconAlt}
            width={20}
            height={20}
            className={`shrink-0 ${iconClassName} `}
          />
        )}
        {text}
      </button>

      <style>
        {
          `
        .text-google-gradient {
  background: linear-gradient(
    90deg,
    rgb(93, 134, 247) 3.85%,
    rgb(56, 130, 247) 17.76%,
    rgb(46, 134, 249) 32.51%,
    rgb(93, 134, 247) 53.43%,
    rgb(104, 96, 213) 94.82%
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
}
        `
        }
      </style>
    </a>
  );
}