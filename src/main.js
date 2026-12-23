import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api';
const form = document.querySelector('.form');
form.addEventListener('submit', event => {
  event.preventDefault();

  const userText = form.elements['search-text'].value.trim();
  if (userText === '') {
    iziToast.error({
      message:
        'Sorry, there are no images matching your search query. Please try again!',
      position: 'topRight',
    });
    return;
  }
  clearGallery();
  showLoader();

  getImagesByQuery(userText)
    .then(data => {
      if (data.hits.length === 0) {
        iziToast.error({
          message:
            'Sorry, there are no images matching your search query. Please try again!',
          position: 'topRight',
        });
      } else {
        createGallery(data.hits);
      }
    })
    .catch(error =>
      iziToast.error({
        message:
          'Failed to fetch images. Please check your internet connection!',
        position: 'topRight',
      })
    )
    .finally(() => {
      hideLoader();
    });
});
