import { useSelector } from "react-redux";
import { Heart } from "lucide-react";
import GifCard from "../Components/GifCard";
import { selectFavourites } from "../APP/Selector";

const Favourites = () => {
  const favs = useSelector(selectFavourites) || [];

  if (favs.length === 0) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center text-neutral-400">
        <Heart className="mb-4 h-10 w-10 text-pink-400" />
        <p className="text-lg font-semibold">No favourites yet</p>
        <p className="mt-2 text-sm text-neutral-500">
          Tap the heart on a GIF to save it here.
        </p>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold text-white">Your Favourites</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {favs.map((gif) => (
          <GifCard
            key={gif.id}
            id={gif.id}
            src={gif.src}
            title={gif.title}
            type={gif.type}
          />
        ))}
      </div>
    </section>
  );
};

export default Favourites;
