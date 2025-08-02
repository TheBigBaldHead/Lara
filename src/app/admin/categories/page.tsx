
'use client';

import { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { products, categories } from "@/lib/mock-data"
import type { Category } from '@/lib/types';
import { PlusCircle, MoreHorizontal, Search } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CategoryDialog } from './category-dialog';
import { Input } from '@/components/ui/input';

const ITEMS_PER_PAGE = 5;

export default function AdminCategoriesPage() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | undefined>(undefined);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const filteredCategories = useMemo(() => {
        if (!searchQuery) return categories;
        return categories.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [searchQuery]);

    const totalPages = Math.ceil(filteredCategories.length / ITEMS_PER_PAGE);

    const paginatedCategories = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return filteredCategories.slice(startIndex, endIndex);
    }, [filteredCategories, currentPage]);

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
    
    const handlePreviousPage = () => {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
    };

    const handleNextPage = () => {
        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
    };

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
                    <div className="mb-4 relative">
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                            placeholder="جستجوی دسته‌بندی..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="pr-10"
                        />
                    </div>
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
                            {paginatedCategories.map((category) => (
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
                                                <DropdownMenuItem onClick={() => handleEditCategory(category)} className="cursor-pointer justify-end">ویرایش</DropdownMenuItem>
                                                <DropdownMenuItem className="cursor-pointer justify-end">حذف</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
                <CardFooter>
                    <div className="text-xs text-muted-foreground">
                        نمایش <strong>{paginatedCategories.length}</strong> از <strong>{filteredCategories.length}</strong> دسته‌بندی
                    </div>
                     {totalPages > 1 && (
                        <Pagination>
                            <PaginationContent>
                                <PaginationItem>
                                <PaginationPrevious
                                    onClick={handlePreviousPage}
                                    className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                                />
                                </PaginationItem>
                                <PaginationItem className="font-medium">
                                    صفحه {currentPage} از {totalPages}
                                </PaginationItem>
                                <PaginationItem>
                                <PaginationNext
                                    onClick={handleNextPage}
                                    className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                                />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    )}
                </CardFooter>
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
