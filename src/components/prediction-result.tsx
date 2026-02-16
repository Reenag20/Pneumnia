import Image from 'next/image';
import { AlertTriangle, CheckCircle2, FileImage, Info, LoaderCircle, AlertCircle } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import type { PneumoniaDiagnosisPredictionOutput } from '@/ai/flows/pneumonia-diagnosis-prediction-flow';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

interface PredictionResultProps {
  prediction: PneumoniaDiagnosisPredictionOutput | null;
  isLoading: boolean;
  placeholderImage?: ImagePlaceholder;
}

export default function PredictionResult({ prediction, isLoading, placeholderImage }: PredictionResultProps) {
  if (isLoading) {
    return (
      <Card className="min-h-[30rem] flex flex-col items-center justify-center text-center p-8">
        <LoaderCircle className="w-16 h-16 animate-spin text-primary mb-4" />
        <CardTitle className="text-2xl font-semibold">Analyzing Image</CardTitle>
        <CardDescription>
          Our AI is processing the X-ray. Please wait a moment.
        </CardDescription>
      </Card>
    );
  }

  if (!prediction) {
    return (
      <Card className="min-h-[30rem] flex flex-col items-center justify-center text-center p-8">
        <div className="w-48 h-48 relative mb-4">
          {placeholderImage && (
            <Image
              src={placeholderImage.imageUrl}
              alt={placeholderImage.description}
              data-ai-hint={placeholderImage.imageHint}
              fill
              className="object-cover rounded-lg"
            />
          )}
           <div className="absolute inset-0 bg-background/80 flex items-center justify-center rounded-lg">
             <FileImage className="w-16 h-16 text-muted-foreground" />
           </div>
        </div>
        <CardTitle className="text-2xl font-semibold">Awaiting Analysis</CardTitle>
        <CardDescription>
          Upload a chest X-ray to begin the diagnosis process.
        </CardDescription>
      </Card>
    );
  }

  const confidencePercent = Math.round(prediction.confidenceScore * 100);
  const isPneumonia = prediction.classification === 'Pneumonia';

  return (
    <Card className="min-h-[30rem]">
      <CardHeader>
        <CardTitle className="text-2xl">Analysis Result</CardTitle>
        <CardDescription>AI-powered diagnostic support.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center space-y-4 p-6 rounded-lg bg-secondary/50">
          <div className="flex items-center gap-3">
             {isPneumonia ? <AlertCircle className="w-8 h-8 text-destructive" /> : <CheckCircle2 className="w-8 h-8 text-green-600" />}
            <p className="text-3xl font-bold">{prediction.classification}</p>
          </div>
          <Badge variant={isPneumonia ? 'destructive' : 'secondary'} className="text-sm">
            {isPneumonia ? 'Pneumonia Detected' : 'Normal'}
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-sm font-medium text-muted-foreground">Confidence Score</span>
            <span className="text-lg font-bold">{confidencePercent}%</span>
          </div>
          <Progress value={confidencePercent} className={cn(isPneumonia ? '[&>div]:bg-destructive' : '[&>div]:bg-green-600')}/>
        </div>
        
        {prediction.ambiguous && (
          <Alert variant="warning">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Ambiguous Result</AlertTitle>
            <AlertDescription>
              {prediction.reviewRecommendation || 'The model confidence is low. A review by a medical professional is strongly recommended.'}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter>
         <div className="text-sm text-muted-foreground flex items-start gap-2">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <p><span className="font-semibold">Explanation:</span> {prediction.confidenceExplanation}</p>
         </div>
      </CardFooter>
    </Card>
  );
}
