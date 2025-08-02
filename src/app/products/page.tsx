
'use client';

import { useState, useMemo } from 'react';
import { products, categories } from '@/lib/mock-data';
import type { Product, Category } from '@/lib/types';
import ProductCard from '@/components/product-card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"


const ITEMS_PER_PAGE = 8;

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.categoryId === selectedCategory;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    return filtered;
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, currentPage]);

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setCurrentPage(1);
  }
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
      setCurrentPage(1);
  }

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };


  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold text-foreground">
          محصولات ما
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          جدیدترین و بهترین محصولات را اینجا پیدا کنید
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-12">
        <aside className="w-full md:w-1/4 lg:w-1/5">
          <div className="sticky top-8 space-y-8">
             <div>
                <h3 className="text-xl font-headline font-semibold mb-4">
                    جستجو
                </h3>
                <div className="relative">
                <Input
                    type="text"
                    placeholder="نام محصول..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full pr-10"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                </div>
            </div>

            <div>
              <h3 className="text-xl font-headline font-semibold mb-4">
                دسته‌بندی‌ها
              </h3>
              <RadioGroup
                dir="rtl"
                defaultValue="all"
                onValueChange={handleCategoryChange}
                className="space-y-3"
              >
                <div className="flex items-center space-x-2 space-x-reverse">
                   <RadioGroupItem value="all" id="cat-all" />
                  <Label htmlFor="cat-all" className="text-base font-medium cursor-pointer">
                    همه
                  </Label>
                </div>
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center space-x-2 space-x-reverse"
                  >
                    <RadioGroupItem value={category.id} id={`cat-${category.id}`} />
                    <Label htmlFor={`cat-${category.id}`} className="text-base font-medium cursor-pointer">
                      {category.name}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
        </aside>

        <main className="w-full md:w-3/4 lg:w-4/5">
          {paginatedProducts.length > 0 ? (
            <div className="flex flex-col gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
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
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground">
                محصولی با این مشخصات یافت نشد.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
