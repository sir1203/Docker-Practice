"use server";
import { redirect } from "next/navigation";
import { cache } from "react";

const ENVURL = process.env.URL;
const API = process.env.API_KEY;

export const getMyData = cache(async (type = "movie", genre = "", page = 1) => {
  const url = `${ENVURL}/${type}/${genre}?api_key=${API}&page=${page}`;

  const res = await fetch(url, {
    next: { revalidate: 86400 },
  });

  if (!res) return console.warn("Error while fetching Data");

  return res.json();
});

export const GetDetails = cache(async (id, type) => {
  const url = `${ENVURL}/${type}/${id}?api_key=${API}`;
  const res = await fetch(url, {
    next: { revalidate: 86400 },
  });

  if (!res) return console.warn("Error while fetching Data");

  return res.json();
});

export const getFilterData = cache(async (type = "movie", filter, page = 1) => {
  const url = `${ENVURL}/discover/${type}?api_key=${API}&${filter}&page=${page}`;
  const res = await fetch(url, {
    next: { revalidate: 86400 }, // 24 hours
  });

  if (!res) return console.warn("Error while fetching Data");

  return res.json();
});

export async function getSearch(type, query) {
  if (!query) return { results: [] }; // prevents useless API call

  const url = `${ENVURL}/search/${type}?api_key=${API}&query=${encodeURIComponent(query)}`;

  const res = await fetch(url, {
    next: { revalidate: 60 }, // cache for 1 minute
  });

  if (!res.ok) {
    console.error("Search API Error");
    return { results: [] };
  }

  return res.json();
}
