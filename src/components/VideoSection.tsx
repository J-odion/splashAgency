import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";

const videos = [
  {
    id: 1,
    title: "Our Design Process",
    description: "See how we transform ideas into stunning visual experiences that drive results.",
    thumbnail: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=1200&h=675&fit=crop&auto=format",
    videoId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    duration: "3:45"
  },
  {
    id: 2,
    title: "SaaS Development Showcase",
    description: "Discover how we build scalable, robust software solutions that grow with your business.",
    thumbnail: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&h=675&fit=crop&auto=format",
    videoId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    duration: "5:12"
  },
  {
    id: 3,
    title: "Client Success Stories",
    description: "Real stories from real clients about how we've helped transform their businesses.",
    thumbnail: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&h=675&fit=crop&auto=format",
    videoId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    duration: "4:30"
  }
];

const VideoSection = () => {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const nextVideo = () => {
    setCurrentVideo((prev) => (prev + 1) % videos.length);
    setIsPlaying(false);
  };

  const prevVideo = () => {
    setCurrentVideo((prev) => (prev - 1 + videos.length) % videos.length);
    setIsPlaying(false);
  };

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  const currentVideoData = videos[currentVideo];

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            See Our Work in{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Action
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Watch how we bring ideas to life and deliver exceptional results for our clients.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Video Player */}
          <Card className="overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 shadow-strong">
            <div className="relative aspect-video group">
              {!isPlaying ? (
                <>
                  <img 
                    src={currentVideoData.thumbnail}
                    alt={currentVideoData.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-colors duration-300">
                    <Button
                      size="lg"
                      onClick={handlePlayVideo}
                      className="w-20 h-20 rounded-full bg-white/90 hover:bg-white text-black hover:text-black hover:scale-110 transition-all duration-300 shadow-2xl"
                    >
                      <Play className="w-8 h-8 ml-1" fill="currentColor" />
                    </Button>
                  </div>

                  {/* Video Duration */}
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    {currentVideoData.duration}
                  </div>
                </>
              ) : (
                <iframe
                  src={`https://www.youtube.com/embed/${currentVideoData.videoId}?autoplay=1`}
                  title={currentVideoData.title}
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>

            <CardContent className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">
                    {currentVideoData.title}
                  </h3>
                  <p className="text-muted-foreground text-lg">
                    {currentVideoData.description}
                  </p>
                </div>

                {/* Navigation */}
                <div className="flex space-x-2 ml-6">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevVideo}
                    className="rounded-full hover:bg-primary hover:text-primary-foreground"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextVideo}
                    className="rounded-full hover:bg-primary hover:text-primary-foreground"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Video Indicators */}
              <div className="flex justify-center space-x-2">
                {videos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentVideo(index);
                      setIsPlaying(false);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentVideo 
                        ? 'w-8 bg-primary' 
                        : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
};

export default VideoSection;