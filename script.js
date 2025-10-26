// API 설정
const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = '9e29c3efd61ec74a71602994287552cb';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// DOM 요소
const moviesContainer = document.getElementById('movies-container');
const loadingElement = document.getElementById('loading');

// 영화 데이터 가져오기
async function fetchNowPlayingMovies() {
    try {
        showLoading();
        
        const response = await fetch(
            `${API_BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`
        );
        
        if (!response.ok) {
            throw new Error('API 요청에 실패했습니다.');
        }
        
        const data = await response.json();
        hideLoading();
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results);
        } else {
            showError('현재 상영중인 영화를 찾을 수 없습니다.');
        }
    } catch (error) {
        console.error('Error fetching movies:', error);
        hideLoading();
        showError('영화 정보를 불러오는데 실패했습니다. 다시 시도해주세요.');
    }
}

// 영화 목록 표시
function displayMovies(movies) {
    moviesContainer.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesContainer.appendChild(movieCard);
    });
}

// 영화 카드 생성
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const posterPath = movie.poster_path 
        ? `${IMAGE_BASE_URL}${movie.poster_path}`
        : 'https://via.placeholder.com/300x450?text=No+Image';
    
    card.innerHTML = `
        <img 
            src="${posterPath}" 
            alt="${movie.title}" 
            class="movie-poster"
            loading="lazy"
            onerror="this.src='https://via.placeholder.com/300x450?text=No+Image'"
        >
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <p class="movie-release">개봉일: ${formatDate(movie.release_date)}</p>
            ${movie.vote_average ? `<span class="movie-rating">⭐ ${movie.vote_average.toFixed(1)}</span>` : ''}
        </div>
    `;
    
    // 카드 클릭 이벤트 (선택사항)
    card.addEventListener('click', () => {
        console.log('Selected movie:', movie.title);
        // 여기에 상세 페이지로 이동하는 로직을 추가할 수 있습니다
    });
    
    return card;
}

// 날짜 포맷팅
function formatDate(dateString) {
    if (!dateString) return '정보 없음';
    
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    return `${year}.${month}.${day}`;
}

// 로딩 표시
function showLoading() {
    loadingElement.classList.remove('hidden');
    moviesContainer.style.display = 'none';
}

function hideLoading() {
    loadingElement.classList.add('hidden');
    moviesContainer.style.display = 'grid';
}

// 에러 메시지 표시
function showError(message) {
    moviesContainer.innerHTML = `<div class="error-message">${message}</div>`;
}

// 페이지 로드 시 영화 데이터 가져오기
document.addEventListener('DOMContentLoaded', () => {
    fetchNowPlayingMovies();
});

