import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const images = [
  "https://picsum.photos/400/200?1",
  "https://picsum.photos/400/200?2",
  "https://picsum.photos/400/200?3",
];

export default function ImageSlideshow() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((index - 1 + images.length) % images.length);

  const next = () =>
    setIndex((index + 1) % images.length);

  return (
    <Card className="max-w-md mx-auto text-center">
      <CardHeader>
        <CardTitle>Image Slideshow</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <img
          src={images[index]}
          alt="Slideshow"
          className="rounded w-full"
        />

        <div className="flex justify-between">
          <Button variant="outline" onClick={prev}>Previous</Button>
          <Button onClick={next}>Next</Button>
        </div>
      </CardContent>
    </Card>
  );
}
