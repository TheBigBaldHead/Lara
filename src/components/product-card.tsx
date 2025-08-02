'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { useCart } from '@/hooks/use-cart';
import { toast } from '@/hooks/use-toast';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();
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
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <Link href={`/products/${product.id}`} className="block">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={600}
            height={600}
            className="w-full h-64 object-cover"
            data-ai-hint="fashion product"
          />
        </Link>
        {product.discountPrice && (
          <Badge variant="destructive" className="absolute top-2 left-2">
            تخفیف
          </Badge>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="mb-2 text-lg font-semibold h-14">
           <Link href={`/products/${product.id}`}>{product.name}</Link>
        </CardTitle>
        <div className="text-left">
          {product.discountPrice ? (
            <div className="flex flex-col items-start gap-1">
              <p className="text-muted-foreground line-through">
                {formatPrice(product.price)}
              </p>
              <p className="text-lg font-bold text-primary-foreground">
                {formatPrice(product.discountPrice)}
              </p>
            </div>
          ) : (
            <p className="text-lg font-bold text-primary-foreground">
              {formatPrice(product.price)}
            </p>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAddToCart} disabled={!product.isAvailable} className="w-full">
          <ShoppingCart className="ml-2 h-4 w-4" />
          {product.isAvailable ? 'افزودن به سبد' : 'ناموجود'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
