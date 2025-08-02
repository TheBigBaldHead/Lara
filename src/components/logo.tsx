import Link from 'next/link';

const StarIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
);

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-primary">
       <div className="w-8 h-8 text-primary">
         <StarIcon />
       </div>
       <span className="font-headline text-3xl font-bold text-gray-800 dark:text-white tracking-wider">
        لارا
      </span>
    </Link>
  );
};

export default Logo;
