import { useDispatch } from "react-redux";
import { setSearch } from "../redux/slice/gallerySlice";
import { useState } from "react";

export default function Filter() {
  const dispatch = useDispatch();
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearch(value));
  }
  return (
    <>
    <form onSubmit={handleSubmit}>
     <input type="text" onChange={(e) => setValue(e.target.value)} value={value} placeholder="Пошук фото..." />
     <button type="submit">Submit</button>
    </form>
    </>
  )
}
