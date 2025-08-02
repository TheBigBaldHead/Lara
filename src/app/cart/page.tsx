'use client';

import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, CreditCard } from 'lucide-react';

export default function CartPage() {
  const { cartItems, removeItem, updateQuantity, totalPrice } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };
  
  const shippingCost = totalPrice > 500000 ? 0 : 50000;
  const finalPrice = totalPrice + shippingCost;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-headline font-bold text-center mb-10">سبد خرید شما</h1>
      {cartItems.length > 0 ? (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex flex-col sm:flex-row items-center gap-4 p-6">
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        width={120}
                        height={120}
                        className="rounded-lg object-cover"
                      />
                      <div className="flex-grow text-center sm:text-right">
                        <h2 className="text-lg font-semibold">{item.name}</h2>
                        <p className="text-muted-foreground mt-1">
                          {formatPrice(item.discountPrice ?? item.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="text-lg font-bold w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="font-bold text-lg w-32 text-center">
                        {formatPrice((item.discountPrice ?? item.price) * item.quantity)}
                      </p>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:bg-destructive/10"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-2xl font-headline">خلاصه سفارش</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">جمع کل</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">هزینه ارسال</span>
                  <span>{shippingCost > 0 ? formatPrice(shippingCost) : 'رایگان'}</span>
                </div>
                <div className="border-t my-4"></div>
                <div className="flex justify-between font-bold text-xl">
                  <span>مبلغ قابل پرداخت</span>
                  <span>{formatPrice(finalPrice)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button size="lg" className="w-full">
                  <CreditCard className="ml-2 h-5 w-5" />
                  ادامه و پرداخت
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-2xl text-muted-foreground">سبد خرید شما خالی است.</p>
          <Button asChild className="mt-6" size="lg">
            <Link href="/">بازگشت به فروشگاه</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
