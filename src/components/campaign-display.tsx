"use client";

import type { CampaignData } from "@/lib/types";
import ContentCard from "./content-card";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

type CampaignDisplayProps = {
  campaignData: CampaignData;
  onReset: () => void;
};

export default function CampaignDisplay({ campaignData, onReset }: CampaignDisplayProps) {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
        <h2 className="text-3xl font-headline font-bold text-center mb-4 sm:mb-0">
          Your 7-Day Content Calendar
        </h2>
        <Button onClick={onReset} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Start Over
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {campaignData.map((post) => (
          <ContentCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
