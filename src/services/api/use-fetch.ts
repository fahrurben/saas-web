/**
 * Usage:
 * fetch = useFetch();
 * response = await fetch(url, {method: 'GET', body: data});
 */

import axios from "axios";

const useFetch = () => {
  const fetch = async (url, { method, body }) => {
    try {
      let response = await axios.get(url);
      return response;
    } catch (error) {}
  };

  return fetch;
};
