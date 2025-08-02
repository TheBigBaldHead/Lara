import Link from 'next/link';

const Star = ({ className }: { className?: string }) => (
    <svg 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path d="M12 0L14.2426 9.75736L24 12L14.2426 14.2426L12 24L9.75736 14.2426L0 12L9.75736 9.75736L12 0Z" />
    </svg>
);

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 text-primary">
      <div className="flex items-end gap-1">
        <Star className="w-6 h-6 text-primary/90" />
        <Star className="w-8 h-8 text-primary" />
        <Star className="w-5 h-5 text-primary/80" />
      </div>
       <span className="font-headline text-3xl font-bold text-gray-800 dark:text-white tracking-wider">
        لارا
      </span>
    </Link>
  );
};

export default Logo;
