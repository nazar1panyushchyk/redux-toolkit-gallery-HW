import { createSlice } from "@reduxjs/toolkit";
import { galleryData } from "../../data/data";

const initialState = {
    image: galleryData,
    search: "",
}
const gallerySlice = createSlice({
    name: "gallery",
    initialState,
    reducers: {
        setSearch(state, action) {
            state.search = action.payload;
        }
    }
})

export const { setSearch } = gallerySlice.actions;
export const galleryReducer = gallerySlice.reducer;