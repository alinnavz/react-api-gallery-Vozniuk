import { useState, useEffect } from "react";
import { fetchPhotos } from "../api/photosApi";

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(() => {
    // читаємо сторінку з localStorage
    const saved = localStorage.getItem("galleryPage");
    return saved ? Number(saved) : 1;
  });

  useEffect(() => {
    //  зберігаємо сторінку в localStorage
    localStorage.setItem("galleryPage", page);

    setLoading(true);
    fetchPhotos(page, 4)
      .then((data) => {
        setPhotos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [page]);

  const handleNext = () => setPage((prev) => prev + 1);
  const handlePrev = () => setPage((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="gallery-wrapper">
      <h1>Галерея</h1>
      <p className="page-counter">Сторінка: {page}</p>

      {loading ? (
        <div className="loader">Завантаження...</div>
      ) : (
        <div className="gallery-grid">
          {photos.map((photo) => (
            <div key={photo.id} className="photo-card">
              <img src={photo.download_url} alt={photo.author} />
              <p className="author"> {photo.author}</p>
            </div>
          ))}
        </div>
      )}

      <div className="buttons">
        <button onClick={handlePrev} disabled={page === 1}>
           Попередні
        </button>
        <button onClick={handleNext}>Наступні</button>
      </div>
    </div>
  );
}