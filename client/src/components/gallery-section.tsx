import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { GalleryImage } from "@shared/schema";

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch gallery images
  const { data: images, isLoading } = useQuery<GalleryImage[]>({
    queryKey: ["/api/gallery"],
  });

  // Upload mutation
  const uploadMutation = useMutation({
    mutationFn: async (files: FileList) => {
      const formData = new FormData();
      Array.from(files).forEach((file) => {
        formData.append('images', file);
      });
      
      return await apiRequest('POST', '/api/gallery', formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({
        title: "Success",
        description: "Images uploaded successfully!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to upload images",
        variant: "destructive",
      });
    },
  });

  // Default gallery images (for demo purposes)
  const defaultImages = [
    {
      id: "security1",
      src: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Security operations"
    },
    {
      id: "training1",
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Training programs"
    },
    {
      id: "corporate1",
      src: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Corporate security"
    },
    {
      id: "meeting1",
      src: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Team meetings"
    },
    {
      id: "equipment1",
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Security equipment"
    },
    {
      id: "facility1",
      src: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Facility management"
    }
  ];

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    // Validate file types
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    const invalidFiles = Array.from(files).filter(file => !validTypes.includes(file.type));
    
    if (invalidFiles.length > 0) {
      toast({
        title: "Invalid file type",
        description: "Only image files (JPEG, PNG, GIF, WebP) are allowed.",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (10MB limit)
    const oversizedFiles = Array.from(files).filter(file => file.size > 10 * 1024 * 1024);
    
    if (oversizedFiles.length > 0) {
      toast({
        title: "File too large",
        description: "Images must be smaller than 10MB.",
        variant: "destructive",
      });
      return;
    }

    uploadMutation.mutate(files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  return (
    <section id="gallery" className="py-24 bg-background dark:bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="gallery-title">
              Gallery
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="gallery-subtitle">
              Showcasing our professional security operations and team
            </p>
          </div>
          
          {/* Upload Section */}
          <Card className="p-8 mb-12" data-testid="gallery-upload">
            <CardContent className="p-0">
              <h3 className="text-2xl font-bold mb-4">Upload Images</h3>
              <div 
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${
                  isDragging 
                    ? 'border-primary/50 bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-input')?.click()}
                data-testid="upload-area"
              >
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-semibold mb-2">Drop files here or click to upload</p>
                <p className="text-sm text-muted-foreground">PNG, JPG, JPEG up to 10MB</p>
                <input 
                  type="file" 
                  multiple 
                  accept="image/*" 
                  className="hidden" 
                  id="file-input"
                  onChange={(e) => handleFileSelect(e.target.files)}
                  data-testid="file-input"
                />
              </div>
              {uploadMutation.isPending && (
                <div className="mt-4 text-center">
                  <p className="text-sm text-muted-foreground">Uploading...</p>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="gallery-grid">
            {isLoading ? (
              <div className="col-span-full text-center py-12">
                <ImageIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Loading gallery...</p>
              </div>
            ) : (
              <>
                {/* Show uploaded images if any */}
                {images?.map((image) => (
                  <div 
                    key={image.id}
                    className="group cursor-pointer"
                    onClick={() => setSelectedImage(`/uploads/${image.filename}`)}
                    data-testid={`gallery-image-${image.id}`}
                  >
                    <img 
                      src={`/uploads/${image.filename}`}
                      alt={image.originalName}
                      className="w-full h-64 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
                
                {/* Show default images */}
                {defaultImages.map((image) => (
                  <div 
                    key={image.id}
                    className="group cursor-pointer"
                    onClick={() => setSelectedImage(image.src)}
                    data-testid={`gallery-default-${image.id}`}
                  >
                    <img 
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-64 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
                
                {/* Empty state */}
                {!images?.length && defaultImages.length === 0 && (
                  <div className="col-span-full text-center py-12">
                    <ImageIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">No images uploaded yet. Start by uploading some images!</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-auto" data-testid="image-modal">
          <DialogHeader>
            <DialogTitle>Image Preview</DialogTitle>
          </DialogHeader>
          {selectedImage && (
            <img 
              src={selectedImage}
              alt="Preview"
              className="w-full h-auto rounded-xl"
              data-testid="modal-image"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
