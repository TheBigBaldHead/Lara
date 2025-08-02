import Link from 'next/link';
import { Star } from 'lucide-react';

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-primary">
       <div className="w-8 h-8 text-primary">
         <Star className="w-8 h-8" />
       </div>
       <span className="font-headline text-3xl font-bold text-gray-800 dark:text-white tracking-wider">
        لارا
      </span>
    </Link>
  );
};

export default Logo;
