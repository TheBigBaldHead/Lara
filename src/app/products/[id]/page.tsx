'use client';

import { products } from '@/lib/mock-data';
import type { Product } from '@/lib/types';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, ShoppingCart, XCircle } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { toast } from '@/hooks/use-toast';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

type ProductPageProps = {
  params: {
    id: string;
  };
};

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.id === params.id);
  const { addItem } = useCart();

  if (!product) {
    notFound();
  }
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };
  
  const handleAddToCart = () => {
    addItem(product);
    toast({
      title: "محصول اضافه شد",
      description: `"${product.name}" به سبد خرید شما اضافه شد.`,
    })
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="w-full">
           <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((img, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-square relative">
                     <Image
                        src={img}
                        alt={`${product.name} - تصویر ${index + 1}`}
                        fill
                        className="rounded-lg object-cover shadow-lg"
                        data-ai-hint="product detail"
                      />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="right-14 left-auto" />
            <CarouselNext className="right-2 left-auto"/>
          </Carousel>
        </div>
        <div className="flex flex-col">
          <h1 className="text-4xl font-headline font-bold mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            {product.stock > 0 ? (
              <Badge variant="default" className="bg-green-100 text-green-800 border-green-300">
                <CheckCircle className="ml-1 h-4 w-4" />
                {`موجود در انبار (${product.stock} عدد)`}
              </Badge>
            ) : (
              <Badge variant="destructive">
                <XCircle className="ml-1 h-4 w-4" />
                ناموجود
              </Badge>
            )}
            {product.discountPrice && <Badge variant="destructive">تخفیف ویژه</Badge>}
          </div>

          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-8 text-left">
            {product.discountPrice ? (
              <div className="flex flex-col items-start gap-1">
                <p className="text-xl text-muted-foreground line-through">
                  {formatPrice(product.price)}
                </p>
                <p className="text-3xl font-bold text-primary-foreground">
                  {formatPrice(product.discountPrice)}
                </p>
              </div>
            ) : (
              <p className="text-3xl font-bold text-primary-foreground">
                {formatPrice(product.price)}
              </p>
            )}
          </div>
          
          <Button onClick={handleAddToCart} size="lg" disabled={product.stock === 0} className="w-full md:w-auto">
            <ShoppingCart className="ml-2 h-5 w-5" />
            افزودن به سبد خرید
          </Button>

          <div className="mt-10 border-t pt-6">
            <h3 className="text-xl font-headline font-semibold mb-3">ویژگی‌ها:</h3>
            <ul className="space-y-2 list-disc list-inside text-muted-foreground">
              {product.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
