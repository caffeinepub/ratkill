import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAddAffiliateLink } from '@/hooks/useQueries';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface FormData {
  productName: string;
  asin: string;
  url: string;
  category: string;
}

const categories = [
  'Electronics',
  'Books',
  'Home & Kitchen',
  'Sports & Outdoors',
  'Toys & Games',
  'Clothing',
  'Health & Personal Care',
  'Beauty',
  'Automotive',
  'Other',
];

export default function AddAffiliateLinkForm({ onSuccess }: { onSuccess?: () => void }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>();

  const addLinkMutation = useAddAffiliateLink();
  const selectedCategory = watch('category');

  const onSubmit = async (data: FormData) => {
    // Validate ASIN format (10 alphanumeric characters)
    if (!/^[A-Z0-9]{10}$/i.test(data.asin)) {
      toast.error('Invalid ASIN format. Must be 10 alphanumeric characters.');
      return;
    }

    // Validate URL format
    if (!data.url.startsWith('https://')) {
      toast.error('URL must start with https://');
      return;
    }

    try {
      await addLinkMutation.mutateAsync(data);
      toast.success('Affiliate link added successfully!');
      reset();
      onSuccess?.();
    } catch (error) {
      toast.error('Failed to add affiliate link');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="productName">Product Name *</Label>
          <Input
            id="productName"
            placeholder="e.g., Wireless Headphones"
            {...register('productName', { required: 'Product name is required' })}
          />
          {errors.productName && (
            <p className="text-sm text-destructive">{errors.productName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="asin">ASIN *</Label>
          <Input
            id="asin"
            placeholder="e.g., B08N5WRWNW"
            maxLength={10}
            {...register('asin', {
              required: 'ASIN is required',
              pattern: {
                value: /^[A-Z0-9]{10}$/i,
                message: 'ASIN must be 10 alphanumeric characters',
              },
            })}
          />
          {errors.asin && <p className="text-sm text-destructive">{errors.asin.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="url">Affiliate URL *</Label>
        <Input
          id="url"
          type="url"
          placeholder="https://www.amazon.com/..."
          {...register('url', {
            required: 'URL is required',
            pattern: {
              value: /^https:\/\/.+/,
              message: 'URL must start with https://',
            },
          })}
        />
        {errors.url && <p className="text-sm text-destructive">{errors.url.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category *</Label>
        <Select
          value={selectedCategory}
          onValueChange={(value) => setValue('category', value)}
          required
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <input type="hidden" {...register('category', { required: 'Category is required' })} />
        {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
      </div>

      <div className="flex justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => reset()}
          disabled={addLinkMutation.isPending}
        >
          Clear
        </Button>
        <Button type="submit" disabled={addLinkMutation.isPending}>
          {addLinkMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Add Link
        </Button>
      </div>
    </form>
  );
}
