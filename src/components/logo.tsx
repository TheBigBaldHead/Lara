import Link from 'next/link';

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 text-primary">
       <span className="font-headline text-3xl font-bold text-gray-800 dark:text-white tracking-wider">
        لارا
      </span>
    </Link>
  );
};

export default Logo;
