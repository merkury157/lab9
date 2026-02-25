const gallery = document.getElementById('gallery');

export function renderImages(images) {
    images.forEach(imgData => {
        const img = document.createElement('img');
        img.src = imgData.download_url;
        img.alt = `Author: ${imgData.author}`;
        img.classList.add('gallery-item');

        gallery.appendChild(img);
    });
}

export function clearGallery() {
    gallery.innerHTML = '';
}

export function removeLastImage() {
    if (gallery.lastElementChild) {
        gallery.lastElementChild.remove();
    } else {
        alert('Галерея порожня!');
    }
}

export function reverseGallery() {
    const images = Array.from(gallery.children);
    gallery.innerHTML = '';
    images.reverse().forEach(img => gallery.appendChild(img));
}