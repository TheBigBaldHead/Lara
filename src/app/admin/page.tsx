import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { products, categories } from '@/lib/mock-data';
import { Package, List, DollarSign, ShoppingCart } from 'lucide-react';

export default function AdminDashboard() {
  const totalProducts = products.length;
  const totalCategories = categories.length;

  const stats = [
    { title: 'کل محصولات', value: totalProducts, icon: Package, description: 'تعداد کل محصولات فروشگاه' },
    { title: 'کل دسته‌بندی‌ها', value: totalCategories, icon: List, description: 'تعداد کل دسته‌بندی‌ها' },
    { title: 'مجموع فروش', value: '۱۲,۵۰۰,۰۰۰ تومان', icon: DollarSign, description: 'فروش کل در ماه اخیر' },
    { title: 'سفارشات جدید', value: '۴۲', icon: ShoppingCart, description: 'سفارشات جدید در این هفته' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-headline font-bold mb-6">داشبورد مدیریت</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground pt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
       <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>فعالیت‌های اخیر</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
                نمودارها و گزارشات فروش در اینجا نمایش داده خواهند شد.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
