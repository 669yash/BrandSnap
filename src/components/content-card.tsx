"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import type { ContentPost } from "@/lib/types";
import { regenerateImageAction } from "@/lib/actions";
import { Dices, Edit, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from "./ui/label";
import { useToast } from "@/hooks/use-toast";

type ContentCardProps = {
  post: ContentPost;
};

export default function ContentCard({ post }: ContentCardProps) {
  const [currentPost, setCurrentPost] = useState(post);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [editedVisualDesc, setEditedVisualDesc] = useState(post.visualDescription);
  const { toast } = useToast();

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    try {
      // Note: In a real app, you'd get campaign specifics from a context or prop
      const campaignInfo = {
        visualDescription: editedVisualDesc,
        campaignDescription: "A marketing campaign.",
        desiredTone: "professional",
      };
      const result = await regenerateImageAction(campaignInfo);
      setCurrentPost({ ...currentPost, imageUrl: result.imageUrl, visualDescription: editedVisualDesc });
      toast({
        title: "Image Regenerated!",
        description: "The new image has been successfully generated.",
      });
    } catch (error) {
      console.error("Failed to regenerate image:", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem regenerating the image.",
      });
    } finally {
      setIsRegenerating(false);
    }
  };

  return (
    <Card className="flex flex-col shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-xl">{currentPost.day}: <span className="font-body font-normal text-muted-foreground">{currentPost.postIdea}</span></CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <div className="relative aspect-square w-full rounded-lg overflow-hidden">
          <Image
            src={currentPost.imageUrl}
            alt={currentPost.visualDescription}
            fill
            className="object-cover"
            data-ai-hint="social media lifestyle"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
           <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary" size="sm" className="absolute bottom-2 right-2 opacity-80 hover:opacity-100">
                <Edit className="w-4 h-4 mr-2"/>
                Refine Image
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Refine Image Prompt</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <Label htmlFor="visual-description">Describe the image you want to see:</Label>
                <Textarea
                  id="visual-description"
                  value={editedVisualDesc}
                  onChange={(e) => setEditedVisualDesc(e.target.value)}
                  className="min-h-[120px]"
                />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button onClick={handleRegenerate} disabled={isRegenerating}>
                  {isRegenerating ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Dices className="mr-2 h-4 w-4" />
                  )}
                  Regenerate
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-2">
          <Label htmlFor={`caption-${currentPost.id}`}>Caption</Label>
          <Textarea
            id={`caption-${currentPost.id}`}
            value={currentPost.caption}
            onChange={(e) => setCurrentPost({ ...currentPost, caption: e.target.value })}
            className="w-full text-sm min-h-[100px]"
          />
        </div>
        
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-2">
         <Label>Hashtags</Label>
        <div className="flex flex-wrap gap-2">
          {currentPost.hashtags.map((tag, i) => (
            <Badge key={i} variant="secondary">{tag}</Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
