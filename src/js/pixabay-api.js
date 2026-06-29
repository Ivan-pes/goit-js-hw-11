import axios from 'axios';

// 🔑 Встав сюди свій унікальний ключ доступу до Pixabay API.
// Отримати його можна після реєстрації на https://pixabay.com/api/docs/
const API_KEY = '56499651-8c2b8e57592df7b60c07b8a6a';
const BASE_URL = 'https://pixabay.com/api/';

export function getImagesByQuery(query) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  };

  return axios.get(BASE_URL, { params }).then(response => response.data);
}
