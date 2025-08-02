
'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Product } from '@/lib/types';
import { categories } from '@/lib/mock-data';

interface ProductDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSave: (product: Product) => void;
    product?: Product;
}

const formSchema = z.object({
  name: z.string().min(2, { message: "نام محصول باید حداقل ۲ کاراکتر باشد." }),
  description: z.string().min(10, { message: "توضیحات محصول باید حداقل ۱۰ کاراکتر باشد." }),
  price: z.coerce.number().min(0, { message: "قیمت باید یک عدد مثبت باشد." }),
  discountPrice: z.coerce.number().optional(),
  stock: z.coerce.number().min(0, { message: "موجودی باید یک عدد مثبت باشد." }),
  categoryId: z.string({ required_error: "انتخاب دسته‌بندی الزامی است." }),
  features: z.string().optional(),
});

export function ProductDialog({ isOpen, onOpenChange, onSave, product }: ProductDialogProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        name: '',
        description: '',
        price: 0,
        discountPrice: undefined,
        stock: 0,
        categoryId: undefined,
        features: '',
    },
  });

  useEffect(() => {
    if (isOpen) {
        if (product) {
          form.reset({
            ...product,
            features: product.features.join(', '),
          });
        } else {
            form.reset({
                name: '',
                description: '',
                price: 0,
                discountPrice: undefined,
                stock: 0,
                categoryId: undefined,
                features: '',
            });
        }
    }
  }, [product, form, isOpen]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const newProduct: Product = {
      id: product?.id || `prod${Date.now()}`,
      images: product?.images || ['https://placehold.co/600x600.png'],
      ...values,
      features: values.features ? values.features.split(',').map(f => f.trim()) : [],
    };
    onSave(newProduct);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{product ? 'ویرایش محصول' : 'افزودن محصول جدید'}</DialogTitle>
          <DialogDescription>
            اطلاعات محصول را در فرم زیر وارد کنید.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نام محصول</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>توضیحات</FormLabel>
                  <FormControl>
                    <Textarea rows={4} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>قیمت (تومان)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="discountPrice"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>قیمت با تخفیف (تومان)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
             <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="categoryId"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>دسته‌بندی</FormLabel>
                            <Select dir="rtl" onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="یک دسته‌بندی انتخاب کنید" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {categories.map(cat => (
                                        <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                <FormField
                control={form.control}
                name="stock"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>تعداد موجودی</FormLabel>
                    <FormControl>
                        <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <FormField
              control={form.control}
              name="features"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ویژگی‌ها (با کاما جدا کنید)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="gap-2 sm:gap-0 sm:justify-start pt-4">
              <Button type="submit">ذخیره</Button>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>لغو</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
