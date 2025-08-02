import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import Logo from '@/components/logo';

export default function LandingPage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-muted/20 dark:bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4 text-center lg:text-right">
                <div className="space-y-2">
                   <div className="inline-block rounded-lg bg-secondary text-secondary-foreground px-3 py-1 text-sm">
                    فروشگاه آنلاین لارا
                  </div>
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    زیبایی و ظرافت در دستان شما
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl mx-auto lg:mx-0">
                    جدیدترین و باکیفیت‌ترین محصولات مد و زیبایی را در لارا کشف کنید. ما بهترین‌ها را برای شما فراهم کرده‌ایم.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center lg:justify-start">
                  <Button asChild size="lg">
                    <Link href="/products">
                      مشاهده همه محصولات
                      <ArrowLeft className="mr-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
               <Image
                src="https://placehold.co/600x600.png"
                width="600"
                height="600"
                alt="Hero"
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                data-ai-hint="fashion model"
              />
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">محصولات ویژه</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  نگاهی به مجموعه‌ای از پرفروش‌ترین و محبوب‌ترین محصولات ما بیندازید.
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
              {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 border-t">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                به خانواده بزرگ لارا بپیوندید
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                برای دریافت آخرین اخبار، تخفیف‌های ویژه و پیشنهادات شگفت‌انگیز، در خبرنامه ما عضو شوید.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <form className="flex space-x-2 space-x-reverse">
                <Button type="submit" className="flex-shrink-0">عضویت</Button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
