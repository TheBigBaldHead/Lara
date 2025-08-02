
'use client';

import { useState, useMemo } from 'react';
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

export default function AdminProductsPage() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = useMemo(() => {
        if (!searchQuery) return products;
        return products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [searchQuery]);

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
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pr-10"
                        />
                    </div>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>نام محصول</TableHead>
                                <TableHead>دسته‌بندی</TableHead>
                                <TableHead>قیمت</TableHead>
                                <TableHead>وضعیت</TableHead>
                                <TableHead>
                                    <span className="sr-only">عملیات</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredProducts.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">{product.name}</TableCell>
                                    <TableCell>{getCategoryName(product.categoryId)}</TableCell>
                                    <TableCell>{formatPrice(product.discountPrice || product.price)}</TableCell>
                                    <TableCell>
                                        <Badge variant={product.isAvailable ? "default" : "destructive"} className={product.isAvailable ? "bg-green-100 text-green-800" : ""}>
                                            {product.isAvailable ? 'موجود' : 'ناموجود'}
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
