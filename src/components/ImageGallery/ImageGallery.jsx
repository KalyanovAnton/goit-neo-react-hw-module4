import ImageCard from "../ImageCard/ImageCard";
import css from "./ImageGallery.module.css";

export default function ImageGallery({ photo, onClick }) {
  return (
    <ul className={css.galleryList}>
      {photo.map(({ id, description, urls }) => (
        <li
          onClick={() => onClick(urls.full)}
          className={css.galleryItem}
          key={id}
        >
          <div>
            <ImageCard description={description} urls={urls} />
          </div>
        </li>
      ))}
    </ul>
  );
}
