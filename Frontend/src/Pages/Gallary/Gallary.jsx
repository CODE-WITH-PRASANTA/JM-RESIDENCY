import React, { useEffect, useState } from "react";
import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb";
import GallaryFirst from "../../Components/GallaryFirst/GallaryFirst";
import GallarySecond from "../../Components/GallarySecond/GallarySecond";
import { API_BASE } from "../../config/api";

const Gallary = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetchGallery = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/gallery`);
        const data = await res.json();
        if (!cancelled && res.ok && Array.isArray(data.photos)) {
          setPhotos(data.photos);
        }
      } catch {
        if (!cancelled) setPhotos([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchGallery();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="jm-gallery-page">
      <Breadcrumb
        title="Photo Gallery"
        subtitle="Explore rooms, calm spaces, and moments from JM Residency in Puri."
      />
      <GallaryFirst photos={photos} loading={loading} />
      <GallarySecond photos={photos} />
    </div>
  );
};

export default Gallary;