import axios from "axios";

export const api = axios.create({
  baseURL: "https://trainee.fidelis.workers.dev/api",
  withCredentials: false,
  headers: {
    Authorization: "Bearer d9117611-5745-4d85-b1f1-10bdc0cd479d",
    "Content-Type": "application/json",
  },
});
