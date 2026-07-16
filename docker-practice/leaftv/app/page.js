import React from "react";
import HeroSlider from "@/components/HeroSlider";
import LabelTitle from "@/components/Home/LabelTitle";
import HorizontalCardContainer from "@/components/Home/HorizontalCardContainer";
import { getMyData } from "@/lib/FetchData/getData";

export async function generateMetadata() {
  try {
    const trending = await getMyData("trending/movie", "day");

    const topMovie = trending?.results?.[0];
    return {
      title: topMovie
        ? `Watch ${topMovie.title || topMovie.name} and More Trending Movies On leafTv`
        : "Watch Trending Movies & TV Shows Online",
      description:
        topMovie?.overview?.slice(0, 150) ||
        "Discover trending movies, popular TV shows, and top-rated entertainment in one place.",

      openGraph: {
        title: "Trending Movies & TV Shows",
        description:
          "Stream the latest movies and binge-worthy TV shows anytime.",
        url: "https://leaftv.fun",
        siteName: "leaftv",
        images: topMovie?.poster_path
          ? [
              {
                url: `https://image.tmdb.org/t/p/w780${topMovie.poster_path}`,
                width: 780,
                height: 1170,
              },
            ]
          : [],
        type: "website",
      },
    };
  } catch (error) {
    return {
      title: "LeafTv - Watch Movies ,Tv shows and Anime",
      description:
        " Stream popular movies and TV shows with lightning-fast performance.",
    };
  }
}

const Home = async () => {
  const [MovieData, TVData, TopRated, TrendingDay] = await Promise.all([
    getMyData("movie", "popular", 1),
    getMyData("tv", "popular", 1),
    getMyData("tv", "top_rated", 1),
    getMyData("trending/movie", "week"),
  ]);

  const hero = TrendingDay?.results?.slice(0, 8);

  return (
    <div>
      <HeroSlider data={hero} />

      <div className="xxl px-1 py-4">
        <LabelTitle title="Popular Movies" LinkUrl="/movie" />
        <HorizontalCardContainer data={MovieData?.results} />

        <LabelTitle title="Popular TV Shows" LinkUrl="/tv" />
        <HorizontalCardContainer data={TVData?.results} />

        <LabelTitle title="Top Rated TV Shows" />
        <HorizontalCardContainer data={TopRated?.results} />
      </div>
    </div>
  );
};

export default Home;
