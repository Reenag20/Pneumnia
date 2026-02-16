'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, FileImage, LoaderCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { analyzePneumonia } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import PredictionResult from '@/components/prediction-result';
import type { PneumoniaDiagnosisPredictionOutput } from '@/ai/flows/pneumonia-diagnosis-prediction-flow';

const FormSchema = z.object({
  image: z
    .any()
    .refine((file) => file instanceof File, 'Please upload an image file.')
    .refine(
      (file) => file?.size <= 5 * 1024 * 1024,
      `Max file size is 5MB.`
    )
    .refine(
      (file) =>
        ['image/jpeg', 'image/png', 'image/webp'].includes(file?.type),
      'Only .jpg, .png, and .webp formats are supported.'
    ),
});

type FormValues = z.infer<typeof FormSchema>;

export default function PneumoniaChecker() {
  const [preview, setPreview] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<PneumoniaDiagnosisPredictionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    watch,
    resetField,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
  });

  const file = watch('image');
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setPrediction(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    if (!preview) return;
    setIsLoading(true);
    setPrediction(null);
    try {
      const result = await analyzePneumonia(preview);
      setPrediction(result);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRemoveImage = () => {
    resetField('image');
    setPreview(null);
    setPrediction(null);
  };

  const placeholderImage = PlaceHolderImages.find(p => p.id === 'xray-placeholder');

  return (
    <section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight font-headline">
            Upload X-Ray
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="relative group">
              <label
                htmlFor="image-upload"
                className={`relative flex flex-col items-center justify-center w-full h-80 border-2 border-dashed rounded-lg cursor-pointer transition-colors
                ${errors.image ? 'border-destructive' : 'border-border hover:border-primary'}`}
              >
                {preview ? (
                  <Image
                    src={preview}
                    alt="X-Ray Preview"
                    fill
                    className="object-contain rounded-lg p-2"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                    <Upload className="w-10 h-10 mb-3 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG, or WEBP (MAX. 5MB)
                    </p>
                  </div>
                )}
                 <input
                  id="image-upload"
                  type="file"
                  className="hidden"
                  accept="image/png, image/jpeg, image/webp"
                  {...register('image', {
                    onChange: handleFileChange,
                  })}
                />
              </label>
              {preview && !isLoading && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={handleRemoveImage}
                  >
                    Remove
                  </Button>
                )}
            </div>

            {errors.image && (
              <p className="text-sm font-medium text-destructive">
                {errors.image.message as string}
              </p>
            )}

            <Button
              type="submit"
              className="w-full text-lg py-6"
              disabled={!preview || isLoading}
            >
              {isLoading ? (
                <>
                  <LoaderCircle className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Run Analysis'
              )}
            </Button>
          </form>
        </div>
        
        <div className="lg:sticky lg:top-8">
           <PredictionResult 
            prediction={prediction} 
            isLoading={isLoading} 
            placeholderImage={placeholderImage}
           />
        </div>
      </div>
    </section>
  );
}
