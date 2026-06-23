export default (title, movies) => {
  const noPosterUrl = 'https://placehold.co/500x750/png?text=%E6%9A%AB%E7%84%A1%E6%B5%B7%E5%A0%B1'

  const bubbles = movies.slice(0, 5).map((movie) => {
    const movieTitle = movie.title || '無標題'
    const releaseDate = movie.release_date || '無資料'
    const voteAverage = movie.vote_average ?? '無資料'
    const overview = movie.overview || '暫無簡介'

    const posterUrl = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : noPosterUrl

    const tmdbUrl = movie.id
      ? `https://www.themoviedb.org/movie/${movie.id}?language=zh-TW`
      : 'https://www.themoviedb.org/'

    return {
      type: 'bubble',
      size: 'mega',
      hero: {
        type: 'image',
        url: posterUrl,
        size: 'full',
        aspectRatio: '2:3',
        aspectMode: 'cover',
        action: {
          type: 'uri',
          label: '查看 TMDB',
          uri: tmdbUrl,
        },
      },
      body: {
        type: 'box',
        layout: 'vertical',
        spacing: 'md',
        contents: [
          {
            type: 'text',
            text: movieTitle,
            weight: 'bold',
            size: 'lg',
            wrap: true,
          },
          {
            type: 'text',
            text: `📅 上映日期：${releaseDate}`,
            size: 'sm',
            color: '#666666',
            wrap: true,
          },
          {
            type: 'text',
            text: `⭐ 評分：${voteAverage}`,
            size: 'sm',
            color: '#666666',
          },
          {
            type: 'text',
            text: `${overview.length > 70 ? overview.slice(0, 70) + '...' : overview}`,
            size: 'sm',
            color: '#333333',
            wrap: true,
          },
        ],
      },
      footer: {
        type: 'box',
        layout: 'vertical',
        spacing: 'sm',
        contents: [
          {
            type: 'button',
            style: 'link',
            height: 'sm',
            action: {
              type: 'uri',
              label: '前往 TMDB 查看詳細資料',
              uri: tmdbUrl,
            },
          },
        ],
      },
    }
  })

  return {
    type: 'flex',
    altText: title,
    contents: {
      type: 'carousel',
      contents: bubbles,
    },
  }
}
