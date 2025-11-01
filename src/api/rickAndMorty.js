import axios from "axios";

const api = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
});

export const getCharacters = (page = 1, name = "") =>
  api.get("/character", { params: { page, name } });

export const getCharacterById = (id) => api.get(`/character/${id}`);

export const getEpisodes = (urls) =>
  Promise.all(urls.map((url) => axios.get(url).then((res) => res.data)));