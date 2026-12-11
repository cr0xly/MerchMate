type ProductPhotoProps = {
  photoFileName?: string;
};

export default function ProductPhoto({ photoFileName }: ProductPhotoProps) {
  if (!photoFileName) {
    return null;
  }

  return (
    <img
      className="product-photo"
      src={`${import.meta.env.BASE_URL}products/${photoFileName}`}
      alt=""
      width={56}
      height={56}
    />
  );
}
