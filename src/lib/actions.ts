"use server";

import { generateContentCalendar } from "@/ai/flows/generate-content-calendar";
import { generateCaptionsAndHashtags } from "@/ai/flows/generate-captions-and-hashtags";
import { generateAIImages } from "@/ai/flows/generate-ai-images";
import type { CampaignFormInput, CampaignData } from "./types";

export async function generateCampaignAction(input: CampaignFormInput): Promise<CampaignData> {
  const {
    companyName,
    productDetails,
    campaignSpecifics,
    desiredTone,
    targetAudience,
  } = input;

  const contentCalendarResult = await generateContentCalendar({
    companyName,
    productDetails,
    campaignSpecifics,
    desiredTone,
    targetAudience,
  });

  const campaignData = await Promise.all(
    contentCalendarResult.calendar.map(async (dayData, index) => {
      const [captionsAndHashtags, image] = await Promise.all([
        generateCaptionsAndHashtags({
          campaignDescription: campaignSpecifics,
          tone: desiredTone,
          platform: "Instagram", // Assuming a platform for hashtag generation
          productDetails: productDetails,
        }),
        generateAIImages({
          postDescription: dayData.visualDescription,
          campaignDescription: campaignSpecifics,
          desiredTone: desiredTone,
        }),
      ]);

      return {
        id: `day-${index + 1}`,
        day: dayData.day,
        postIdea: dayData.postIdea,
        // Use the first generated caption, or the original if none are generated
        caption: captionsAndHashtags.captions[0] || dayData.caption,
        hashtags: captionsAndHashtags.hashtags,
        imageUrl: image.imageUrl,
        visualDescription: dayData.visualDescription,
      };
    })
  );

  return campaignData;
}

export async function regenerateImageAction(
  { visualDescription, campaignDescription, desiredTone }: 
  { visualDescription: string, campaignDescription: string, desiredTone: string }
): Promise<{ imageUrl: string }> {
  const image = await generateAIImages({
    postDescription: visualDescription,
    campaignDescription,
    desiredTone,
  });

  return { imageUrl: image.imageUrl };
}
