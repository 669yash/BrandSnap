export type CampaignFormInput = {
  companyName: string;
  productDetails: string;
  campaignSpecifics: string;
  desiredTone: string;
  targetAudience: string;
};

export type ContentPost = {
  id: string; // e.g., 'day-1'
  day: string;
  postIdea: string;
  caption: string;
  hashtags: string[];
  imageUrl: string;
  visualDescription: string;
};

export type CampaignData = ContentPost[];
