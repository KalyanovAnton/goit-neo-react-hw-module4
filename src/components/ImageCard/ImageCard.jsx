import css from './ImageCard.module.css'

export default function ImageCard({description, urls: {small}}) {
  return (
    <div>
      <img className={css.galleryImg} src={small} alt={description} />
    </div>
  );
}
