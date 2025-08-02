
'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar'
import { Home, LayoutGrid, List, Package } from 'lucide-react'
import Logo from '@/components/logo'
import { Button } from '@/components/ui/button'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  
  const navItems = [
    { href: '/admin', label: 'داشبورد', icon: LayoutGrid },
    { href: '/admin/products', label: 'محصولات', icon: Package },
    { href: '/admin/categories', label: 'دسته‌بندی‌ها', icon: List },
  ];

  return (
    <SidebarProvider>
        <div className="flex flex-row-reverse">
            <Sidebar side="right">
                <SidebarHeader>
                <div className="flex items-center gap-2">
                    <Logo />
                    <SidebarTrigger className="mr-auto" />
                </div>
                </SidebarHeader>
                <SidebarContent>
                <SidebarMenu>
                    {navItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                        <Link href={item.href} legacyBehavior passHref>
                        <SidebarMenuButton isActive={pathname === item.href}>
                            <item.icon />
                            <span>{item.label}</span>
                        </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                    ))}
                </SidebarMenu>
                </SidebarContent>
                <SidebarFooter>
                    <Link href="/" legacyBehavior passHref>
                        <Button variant="outline" className="w-full">
                            <Home className="ml-2 h-4 w-4" />
                            بازگشت به سایت
                        </Button>
                    </Link>
                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <div className="p-4 sm:p-6 lg:p-8">
                    {children}
                </div>
            </SidebarInset>
        </div>
    </SidebarProvider>
  );
}
