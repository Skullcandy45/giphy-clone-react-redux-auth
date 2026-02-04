/* eslint-disable react/prop-types */
import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { addFavourites } from "../APP/GiphySlice";

const GifCard = ({ id, src, title, type = "gif" }) => {
  const dispatch = useDispatch();

  const favourites = useSelector((state) => state.gifs.favourites);

  const isFavourite = favourites.some((gif) => gif.id === id);

  return (
    <Link to={`/${type}/${id}`} className="group relative block">
      <img
        src={src}
        alt={title}
        className="h-full w-full rounded-lg object-cover"
      />

      <div className="absolute inset-0 flex items-end justify-end rounded-lg bg-black/0 p-2 transition group-hover:bg-black/40">
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            dispatch(addFavourites({ id, src, title, type }));
          }}
          className="opacity-0 transition group-hover:opacity-100"
        >
          <Heart
            className={`h-5 w-5 ${
              isFavourite
                ? "fill-pink-500 text-pink-500"
                : "text-white hover:text-pink-400"
            }`}
          />
        </button>
      </div>
    </Link>
  );
};

export default GifCard;
