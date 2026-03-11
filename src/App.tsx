import { useState, useEffect } from "react";
import "./App.css";

interface ImageType {
  id: string;
  urls: {
    small: string;
  };
  user: {
    name: string;
  };
}

function App() {
  const [images, setImages] = useState<ImageType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
 const response = await fetch(
  "https://jsonplaceholder.typicode.com/photos?_limit=10"
);

        const data = await response.json();

        setImages(data);
        setLoading(false);
      } catch (error) {
        console.log("Error fetching images");
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  return (
    <div className="container">
      <h1>Image Gallery</h1>

      {loading ? (
        <h2>Loading Images...</h2>
      ) : (
        <div className="flex">
          {images.map((img) => (
            <div className="card" key={img.id}>
              <img
                className="image"
                src={img.urls.small}
                alt="unsplash"
              />
              <p className="author">Photo by {img.user.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;