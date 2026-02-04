import GifCard from "../Components/GifCard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { selectGifs, selectLoading, selectError } from "../APP/Selector";
import { fetchGifs } from "../APP/GiphySlice";
import { useParams } from "react-router-dom";

const CategoriesPage = () => {
  const { category } = useParams();
  const dispatch = useDispatch();

  const categoryGif = useSelector(selectGifs);
  const isLoading = useSelector(selectLoading);
  const errorMessage = useSelector(selectError);

  useEffect(() => {
    if (category) {
      dispatch(fetchGifs({ type: "category", query: category }));
    }
  }, [dispatch, category]);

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

  if (categoryGif.length === 0) {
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
      <h1 className="mb-6 text-2xl font-bold capitalize text-white">
        {category} GIFs
      </h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {categoryGif.map((gif) => (
          <GifCard
            key={gif.id}
            id={gif.id}
            src={gif.images.fixed_width.url}
            title={gif.title}
            type="category"
          />
        ))}
      </div>
    </section>
  );
};

export default CategoriesPage;
