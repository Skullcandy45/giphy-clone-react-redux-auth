import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import GifCard from "../Components/GifCard";
import {
  selectTrendingGifs,
  selectLoading,
  selectError,
} from "../APP/Selector";
import { fetchTrendingGifs } from "../APP/GiphySlice";

const Homepage = () => {
  const dispatch = useDispatch();

  const gifs = useSelector(selectTrendingGifs);
  const isLoading = useSelector(selectLoading);
  const errorMessage = useSelector(selectError);

  useEffect(() => {
    if (!gifs.length) {
      dispatch(fetchTrendingGifs());
    }
  }, [dispatch, gifs.length]);

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-neutral-400">
        Loading GIFs...
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-red-400">
        {errorMessage}
      </div>
    );
  }

  if (!gifs.length) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center text-neutral-400">
        <p className="text-lg font-semibold">No GIFs found</p>
        <p className="mt-2 text-sm text-neutral-500">
          Try searching for something else.
        </p>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold text-white">Trending GIFs</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {gifs.map((gif) => (
          <GifCard
            key={gif.id}
            id={gif.id}
            src={gif.images.fixed_width.url}
            title={gif.title}
            type="trending"
          />
        ))}
      </div>
    </section>
  );
};

export default Homepage;
