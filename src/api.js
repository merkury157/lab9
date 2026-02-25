let page = 1;

export async function fetchImages() {
    try {
        const response = await fetch(
            `https://picsum.photos/v2/list?page=${page}&limit=4`
        );

        if (!response.ok) {
            throw new Error('Помилка завантаження');
        }

        const data = await response.json();
        page++;
        return data;

    } catch (error) {
        console.error('Сталася помилка:', error);
        alert('Не вдалося завантажити картинки');
        return [];
    }
}