import { useSelector } from "react-redux";

export default function Gallery() {
  const { image, search } = useSelector((state) => state.gallery);
  console.log(image);

  const filteredImage = image.filter((photo) => 
    photo.name.toLowerCase().includes(search.toLowerCase())
  );

  if (!search) {
    return null;
  };

  return (
    <>
    <div>
     {filteredImage.map((photo) => (
       <div key={photo.name} style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "7px" }}>
        <div>  
        <img src={photo.url} alt={photo.name} style={{ width: "450px" }} />
        <p>{photo.description}</p>
        </div>
       <div>  
        <img src={photo.url} alt={photo.name} style={{ width: "450px" }} />
        <p>{photo.description}</p>
        </div>
       <div>  
        <img src={photo.url} alt={photo.name} style={{ width: "450px" }} />
        <p>{photo.description}</p>
        </div>
       </div>
      ))}
      </div>
    </>
  )
}
