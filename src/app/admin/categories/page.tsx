
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { products, categories } from "@/lib/mock-data"
import type { Category } from '@/lib/types';
import { PlusCircle, MoreHorizontal } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CategoryDialog } from './category-dialog';

export default function AdminCategoriesPage() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | undefined>(undefined);

    const getProductCountForCategory = (categoryId: string) => {
        return products.filter(p => p.categoryId === categoryId).length;
    }

    const handleAddCategory = () => {
        setSelectedCategory(undefined);
        setDialogOpen(true);
    };

    const handleEditCategory = (category: Category) => {
        setSelectedCategory(category);
        setDialogOpen(true);
    }
    
    const handleSaveCategory = (category: Category) => {
        console.log("Saving category:", category);
        setDialogOpen(false);
    }

    return (
        <>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>مدیریت دسته‌بندی‌ها</CardTitle>
                    <Button onClick={handleAddCategory}>
                        <PlusCircle className="ml-2 h-4 w-4" />
                        افزودن دسته‌بندی جدید
                    </Button>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>نام دسته‌بندی</TableHead>
                                <TableHead>تعداد محصولات</TableHead>
                                <TableHead>
                                    <span className="sr-only">عملیات</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {categories.map((category) => (
                                <TableRow key={category.id}>
                                    <TableCell className="font-medium">{category.name}</TableCell>
                                    <TableCell>{getProductCountForCategory(category.id)}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Toggle menu</span>
                                            </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>عملیات</DropdownMenuLabel>
                                                <DropdownMenuItem onClick={() => handleEditCategory(category)}>ویرایش</DropdownMenuItem>
                                                <DropdownMenuItem>حذف</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
             <CategoryDialog 
                isOpen={dialogOpen}
                onOpenChange={setDialogOpen}
                onSave={handleSaveCategory}
                category={selectedCategory}
            />
        </>
    )
}

