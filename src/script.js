import { fetchImages } from './api.js';
import {
    renderImages,
    clearGallery,
    removeLastImage,
    reverseGallery
} from './gallery.js';

const loadMoreBtn = document.getElementById('loadMoreBtn');
const clearBtn = document.getElementById('clearBtn');
const removeLastBtn = document.getElementById('removeLastBtn');
const reverseBtn = document.getElementById('reverseBtn');

async function loadImages() {
    const images = await fetchImages();
    renderImages(images);
}

// початкове завантаження
loadImages();

loadMoreBtn.addEventListener('click', loadImages);
clearBtn.addEventListener('click', clearGallery);
removeLastBtn.addEventListener('click', removeLastImage);
reverseBtn.addEventListener('click', reverseGallery);