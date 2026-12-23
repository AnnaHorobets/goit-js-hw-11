import axios from 'axios';
const API_KEY = '59331334-821f60db66909df6d2a843766';
const BASE_URL = 'https://pixabay.com/api/';
export function getImagesByQuery(query) {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
}
