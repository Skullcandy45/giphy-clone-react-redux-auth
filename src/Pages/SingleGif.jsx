import { ArrowLeft } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";

import GifCard from "../Components/GifCard";
import { fetchSingleGif, fetchRelatedGifs } from "../APP/GiphySlice";
import {
  selectSingleGif,
  selectRelatedGifs,
  selectLoading,
  selectError,
} from "../APP/Selector";

const SingleGif = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();

  const gif = useSelector(selectSingleGif);
  const related = useSelector(selectRelatedGifs);
  const isLoading = useSelector(selectLoading);
  const errorMessage = useSelector(selectError);

  useEffect(() => {
    if (slug) {
      dispatch(fetchSingleGif({ id: slug }));
      dispatch(fetchRelatedGifs({ id: slug }));
    }
  }, [slug, dispatch]);

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-neutral-400">
        Loading GIF...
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

  if (!gif) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-neutral-400">
        GIF not found
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 text-white">
      <Link
        to={-1}
        className="mb-6 inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>

      <div className="mb-10 flex justify-center">
        <img
          src={gif.images.original.url}
          alt={gif.title}
          className="max-h-[500px] rounded-xl bg-black object-contain"
        />
      </div>

      <h2 className="mb-4 text-xl font-semibold">Related GIFs</h2>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {related.map((gif) => (
          <GifCard
            key={gif.id}
            id={gif.id}
            src={gif.images.fixed_width.url}
            title={gif.title}
            type="gif"
          />
        ))}
      </div>
    </section>
  );
};

export default SingleGif;
