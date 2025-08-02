
'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Home, LayoutGrid, List, Package, PanelLeft } from 'lucide-react'
import Logo from '@/components/logo'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  
  const navItems = [
    { href: '/admin', label: 'داشبورد', icon: LayoutGrid },
    { href: '/admin/products', label: 'محصولات', icon: Package },
    { href: '/admin/categories', label: 'دسته‌بندی‌ها', icon: List },
  ];

  const NavContent = () => (
     <nav className="flex flex-col gap-4">
        <div className="flex-1 p-4 pt-8">
            {navItems.map((item) => (
            <Link key={item.href} href={item.href} legacyBehavior passHref>
                <a className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary-foreground dark:hover:text-primary cursor-pointer",
                    pathname === item.href && "bg-muted text-primary-foreground dark:text-primary"
                )}>
                    <item.icon className="h-4 w-4" />
                    {item.label}
                </a>
            </Link>
            ))}
        </div>
        <div className="mt-auto p-4 border-t">
             <Link href="/" legacyBehavior passHref>
                <Button variant="outline" className="w-full">
                    <Home className="ml-2 h-4 w-4" />
                    بازگشت به سایت
                </Button>
            </Link>
        </div>
    </nav>
  )

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[1fr_220px] lg:grid-cols-[1fr_280px]">
        <div className="flex flex-col">
            <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6 md:hidden">
                 <Sheet>
                    <SheetTrigger asChild>
                        <Button
                        variant="outline"
                        size="icon"
                        className="shrink-0"
                        >
                        <PanelLeft className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="flex flex-col p-0">
                         <div className="p-4 border-b">
                            <Logo />
                        </div>
                        <NavContent />
                    </SheetContent>
                </Sheet>
                <div className='flex-1 text-right'>
                  <Logo />
                </div>
            </header>
            <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
                {children}
            </main>
        </div>
        <div className="hidden border-r bg-muted/40 md:block">
            <div className="flex h-full max-h-screen flex-col gap-2">
               <NavContent />
            </div>
        </div>
    </div>
  );
}
