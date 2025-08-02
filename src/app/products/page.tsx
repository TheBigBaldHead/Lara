
'use client';

import { useState, useMemo } from 'react';
import { products, categories } from '@/lib/mock-data';
import type { Product, Category } from '@/lib/types';
import ProductCard from '@/components/product-card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.categoryId === selectedCategory;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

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

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/4 lg:w-1/5">
          <div className="sticky top-8">
            <h2 className="text-2xl font-headline font-semibold mb-4 border-b pb-2">
              فیلترها
            </h2>

            <div className="relative mb-6">
              <Input
                type="text"
                placeholder="جستجو در محصولات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            </div>

            <div>
              <h3 className="text-xl font-headline font-semibold mb-3">
                دسته‌بندی‌ها
              </h3>
              <RadioGroup
                defaultValue="all"
                onValueChange={setSelectedCategory}
                className="space-y-2"
              >
                <div className="flex items-center justify-end space-x-2 space-x-reverse">
                  <Label htmlFor="cat-all" className="text-base cursor-pointer">
                    همه
                  </Label>
                  <RadioGroupItem value="all" id="cat-all" />
                </div>
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center justify-end space-x-2 space-x-reverse"
                  >
                    <Label htmlFor={`cat-${category.id}`} className="text-base cursor-pointer">
                      {category.name}
                    </Label>
                    <RadioGroupItem value={category.id} id={`cat-${category.id}`} />
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
        </aside>

        <main className="w-full md:w-3/4 lg:w-4/5">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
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
