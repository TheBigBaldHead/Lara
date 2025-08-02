import Link from 'next/link';
import { Gem } from 'lucide-react';

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2.5">
       <div className="w-8 h-8 text-primary">
         <Gem className="w-8 h-8" />
       </div>
       <span className="font-headline text-3xl font-bold text-foreground tracking-wider">
        لارا
      </span>
    </Link>
  );
};

export default Logo;
