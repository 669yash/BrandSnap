"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { Button } from "@/components/ui/button";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Wand2 } from "lucide-react";
import type { CampaignFormInput } from "@/lib/types";

const formSchema = z.object({
  companyName: z.string().min(2, "Company name must be at least 2 characters."),
  logo: z.any().optional(),
  productDetails: z.string().min(10, "Please provide more details about your product."),
  campaignSpecifics: z.string().min(10, "Please provide more specifics about your campaign."),
  desiredTone: z.string().nonempty("Please select a tone."),
  targetAudience: z.string().min(5, "Describe your target audience."),
});

type CampaignFormProps = {
  onGenerate: (data: CampaignFormInput) => void;
};

export default function CampaignForm({ onGenerate }: CampaignFormProps) {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      productDetails: "",
      campaignSpecifics: "",
      desiredTone: "",
      targetAudience: "",
    },
  });

  const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    await onGenerate(values);
    setIsSubmitting(false);
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg border-2 border-primary/20">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Campaign Details</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Sparkle Clean" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="logo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Logo</FormLabel>
                    <FormControl>
                      <div className="flex items-center gap-4">
                        <Button type="button" variant="outline" asChild>
                           <label htmlFor="logo-upload" className="cursor-pointer flex items-center gap-2">
                            <Upload className="w-4 h-4" />
                            Upload Logo
                          </label>
                        </Button>
                        <Input id="logo-upload" type="file" accept="image/*" className="hidden" onChange={handleLogoChange} />
                         {logoPreview && (
                           <Image src={logoPreview} alt="Logo preview" width={40} height={40} className="rounded-full object-cover"/>
                         )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="productDetails"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product/Service Details</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your product or service. What does it do? What are its key features?"
                      className="resize-y min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="campaignSpecifics"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Campaign Specifics</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="What is the goal of this campaign? (e.g., new product launch, holiday promotion, brand awareness)"
                      className="resize-y min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="desiredTone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Desired Tone</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a tone for your campaign" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Funny">Funny & Witty</SelectItem>
                        <SelectItem value="Professional">Professional & Polished</SelectItem>
                        <SelectItem value="Casual">Casual & Friendly</SelectItem>
                        <SelectItem value="Inspirational">Inspirational & Uplifting</SelectItem>
                        <SelectItem value="Adventurous">Adventurous & Bold</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="targetAudience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Audience</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Young professionals, families, tech enthusiasts" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="flex justify-center pt-4">
              <Button type="submit" size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg" disabled={isSubmitting}>
                <Wand2 className="mr-2 h-5 w-5" />
                {isSubmitting ? 'Generating...' : 'Generate Campaign'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
