import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';
const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({
  selector: '.gallery-link',
});

export function createGallery(images) {
  const markup = images
    .map(
      ({
        largeImageURL,
        webformatURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => {
        return `<li class="gallery-item">
  <a class="gallery-link" href="${largeImageURL}" data-description="${tags}">
    <img
      class="gallery-image"
      src="${webformatURL}"
      alt="${tags}"
    />
  </a>
  
  <div class="info">

  <p class="info-item">
  <b>Likes</b>
  <span>${likes}</span>
  </p>
   <p class="info-item">
  <b>Views</b>
  <span>${views}</span>
  </p>
   <p class="info-item">
  <b>Comments</b>
  <span>${comments}</span>
  </p>
  <p class="info-item">
  <b>Downloads</b>
  <span>${downloads}</span>
  </p>
  </div>
  </li>`;
      }
    )
    .join('');
  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
}
export function clearGallery() {
  gallery.innerHTML = '';
}
export function showLoader() {
  loader.classList.remove('is-hidden');
}
export function hideLoader() {
  loader.classList.add('is-hidden');
}
