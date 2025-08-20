"use client";

import { useState } from 'react';
import type { CampaignData, CampaignFormInput } from '@/lib/types';
import { generateCampaignAction } from '@/lib/actions';
import CampaignForm from '@/components/campaign-form';
import CampaignDisplay from '@/components/campaign-display';
import { Logo } from '@/components/icons';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [campaignData, setCampaignData] = useState<CampaignData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateCampaign = async (formData: CampaignFormInput) => {
    setIsLoading(true);
    setError(null);
    setCampaignData(null);
    try {
      const result = await generateCampaignAction(formData);
      setCampaignData(result);
    } catch (err) {
      setError('Failed to generate campaign. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12">
        <div className="inline-flex items-center gap-4 mb-4">
          <Logo className="w-12 h-12 text-primary" />
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-gray-800">
            BrandBoost AI
          </h1>
        </div>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Turn your ideas into a complete social media campaign. Just fill out the details below and let our AI do the heavy lifting.
        </p>
      </header>

      {!campaignData && !isLoading && (
        <CampaignForm onGenerate={handleGenerateCampaign} />
      )}

      {isLoading && <LoadingSkeleton />}

      {error && (
        <div className="text-center text-destructive bg-destructive/10 p-4 rounded-md">
          <p>{error}</p>
        </div>
      )}

      {campaignData && (
        <CampaignDisplay
          campaignData={campaignData}
          onReset={() => {
            setCampaignData(null)
            setError(null)
          }}
        />
      )}
    </main>
  );
}

function LoadingSkeleton() {
  return (
    <div>
      <h2 className="text-3xl font-headline font-bold text-center mb-8">Generating your campaign...</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
            <Skeleton className="h-[300px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
             <Skeleton className="h-10 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
