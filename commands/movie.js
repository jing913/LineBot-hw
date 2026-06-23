import axios from 'axios'
import movieQuickReply from '../templates/movieQuickReply.js'
import movieFlex from '../templates/movieFlex.js'

export default async (event, type, keyword = '') => {
  try {
    let url = ''

    const params = {
      language: 'zh-TW',
      region: 'TW',
      page: 1,
    }

    if (type === 'popular') {
      url = 'https://api.themoviedb.org/3/movie/popular'
    } else if (type === 'nowPlaying') {
      url = 'https://api.themoviedb.org/3/movie/now_playing'
    } else if (type === 'search') {
      url = 'https://api.themoviedb.org/3/search/movie'
      params.query = keyword
    } else {
      await event.reply({
        type: 'text',
        text: `⚠️ 功能發生錯誤
        
        目前無法辨識這個電影查詢類型。`,
      })
      return
    }

    const { data } = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
      },
      params,
    })

    let title = ''
    let introText = ''

    if (type === 'popular') {
      title = '🔥 熱門電影'
      introText = '以下是熱門電影的搜尋結果：'
    }
    if (type === 'nowPlaying') {
      title = '🆕 最近上映'
      introText = '以下是最近上映的搜尋結果：'
    }
    if (type === 'search') {
      title = `🔍 搜尋結果：${keyword}`
      introText = `以下是「${keyword}」的搜尋結果：`
    }

    // 如果查不到電影，改用文字訊息回覆
    if (!data.results || data.results.length === 0) {
      let text = ''

      if (type === 'search') {
        text = `😢 找不到「${keyword}」的相關電影資料

請確認電影名稱是否正確，或改用其他關鍵字搜尋。

例如：
灌籃高手
搜尋電影 灌籃高手`
      } else {
        text = `😢 目前找不到相關電影資料
可能是 TMDB 暫時沒有回傳資料，請稍後再試一次。`
      }

      await event.reply({
        type: 'text',
        text,
        quickReply: movieQuickReply(),
      })

      return
    }

    // 如果有查到電影，改用 Flex Message 卡片回覆
    const flexMessage = movieFlex(title, data.results)

    await event.reply([
      {
        type: 'text',
        text: introText,
      },
      {
        ...flexMessage,
        quickReply: movieQuickReply(),
      },
    ])
  } catch (error) {
    console.error('TMDB 查詢失敗：', error.response?.data || error.message)

    await event.reply({
      type: 'text',
      text: `⚠️ 電影資料查詢失敗

目前無法取得電影資料，可能是網路或 TMDB 服務暫時異常。

請稍後再試一次。`,
      quickReply: movieQuickReply(),
    })
  }
}
