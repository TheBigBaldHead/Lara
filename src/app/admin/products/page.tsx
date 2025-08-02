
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
import { Badge } from "@/components/ui/badge"
import { products, categories } from "@/lib/mock-data"
import type { Product } from '@/lib/types';
import { PlusCircle, MoreHorizontal, Search } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ProductDialog } from './product-dialog';
import { Input } from '@/components/ui/input';

const ITEMS_PER_PAGE = 5;

export default function AdminProductsPage() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const filteredProducts = useMemo(() => {
        if (!searchQuery) return products;
        return products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [searchQuery]);

    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return filteredProducts.slice(startIndex, endIndex);
    }, [filteredProducts, currentPage]);


    const getCategoryName = (categoryId: string) => {
        return categories.find(c => c.id === categoryId)?.name || 'نامشخص';
    }

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
    };

    const handleAddProduct = () => {
        setSelectedProduct(undefined);
        setDialogOpen(true);
    };

    const handleEditProduct = (product: Product) => {
        setSelectedProduct(product);
        setDialogOpen(true);
    }

    const handleSaveProduct = (product: Product) => {
        console.log("Saving product:", product);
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
                    <CardTitle>مدیریت محصولات</CardTitle>
                    <Button onClick={handleAddProduct}>
                        <PlusCircle className="ml-2 h-4 w-4" />
                        افزودن محصول جدید
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 relative">
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                            placeholder="جستجوی محصول..."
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
                                <TableHead>نام محصول</TableHead>
                                <TableHead>دسته‌بندی</TableHead>
                                <TableHead>قیمت</TableHead>
                                <TableHead>موجودی</TableHead>
                                <TableHead>
                                    <span className="sr-only">عملیات</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedProducts.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">{product.name}</TableCell>
                                    <TableCell>{getCategoryName(product.categoryId)}</TableCell>
                                    <TableCell>{formatPrice(product.discountPrice || product.price)}</TableCell>
                                    <TableCell>
                                        <Badge variant={product.stock > 0 ? "default" : "destructive"} className={product.stock > 0 ? "bg-green-100 text-green-800" : ""}>
                                            {product.stock > 0 ? product.stock : 'ناموجود'}
                                        </Badge>
                                    </TableCell>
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
                                                <DropdownMenuItem onClick={() => handleEditProduct(product)} className="cursor-pointer justify-end">ویرایش</DropdownMenuItem>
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
                        نمایش <strong>{paginatedProducts.length}</strong> از <strong>{filteredProducts.length}</strong> محصول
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
            <ProductDialog 
                isOpen={dialogOpen}
                onOpenChange={setDialogOpen}
                onSave={handleSaveProduct}
                product={selectedProduct}
            />
        </>
    )
}
