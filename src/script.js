
const gallery = document.getElementById('gallery');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const clearBtn = document.getElementById('clearBtn');
const removeLastBtn = document.getElementById('removeLastBtn');
const reverseBtn = document.getElementById('reverseBtn');


let page = 1; 


async function fetchImages() {
    try {
        
        const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=4`);
        
        if (!response.ok) {
            throw new Error('Помилка завантаження');
        }

        const data = await response.json();
        renderImages(data);
        page++; 
    } catch (error) {
        console.error('Сталася помилка:', error);
        alert('Не вдалося завантажити картинки');
    }
}

function renderImages(images) {
    images.forEach(imgData => {
        const img = document.createElement('img');
        img.src = imgData.download_url; 
        img.alt = `Author: ${imgData.author}`;
        img.classList.add('gallery-item'); 
        
        
        gallery.appendChild(img);
    });
}

fetchImages();


loadMoreBtn.addEventListener('click', () => {
    fetchImages();
});


clearBtn.addEventListener('click', () => {
    gallery.innerHTML = ''; 
  
});


removeLastBtn.addEventListener('click', () => {
    
    if (gallery.lastElementChild) {
        gallery.lastElementChild.remove();
    } else {
        alert('Галерея порожня!');
    }
});


reverseBtn.addEventListener('click', () => {
    
    const images = Array.from(gallery.children);
    
    
    gallery.innerHTML = '';
    
    
    images.reverse().forEach(img => {
        gallery.appendChild(img);
    });
});
