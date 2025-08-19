import { useEffect, useState } from "react";
import axios from "axios";
import Modal from "react-modal";
import React from "react";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import SearchBar from "./components/SearchBar/SearchBar";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import ImageModal from "./components/ImageModal/ImageModal";

Modal.setAppElement("#root");

function App() {
  const [photo, setPhoto] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleSubmit = (e) => {
    setQuery(e);
    setPhoto([]);
    setError(null);
    setPage(1);
  };

  const handleClick = () => {
    setPage((prev) => prev + 1);
  };

  const handleClickImg = (imgUrl) => {
    setSelectedImage(imgUrl);
    setModalIsOpen(true);
  };

  const closeModal = () => setModalIsOpen(false);

  useEffect(() => {
    if (!query) return;
    async function fetchPhotos() {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://api.unsplash.com/search/photos?query=${query}&client_id=j5yIhrAiTMMAzDcp6YxNajz7gmsP9ohSN6dU8RV8idc&page=${page}&per_page=8`
        );
        console.log(response);
        setPhoto((prev) => [...prev, ...response.data.results]);
      } catch (err) {
        console.error(err);
        setError("Failed to upload photo...");
      } finally {
        setLoading(false);
      }
    }

    fetchPhotos();
  }, [query, page]);

  return (
    <>
      <SearchBar onSubmit={handleSubmit} />
      {error && <ErrorMessage error={error} />}
      <ImageGallery onClick={handleClickImg} photo={photo} />
      {loading && <Loader />}
      {photo.length > 0 && !loading && <LoadMoreBtn onClick={handleClick} />}
      <ImageModal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        imageUrl={selectedImage}
      />
    </>
  );
}

export default App;
