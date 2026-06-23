import 'dotenv/config'
import linebot from 'linebot'
import commandMovie from './commands/movie.js'
import movieQuickReply from './templates/movieQuickReply.js'

const bot = linebot({
  channelId: process.env.CHANNEL_ID,
  channelSecret: process.env.CHANNEL_SECRET,
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
})

const instructionText = `🎬 電影查詢使用說明

你可以點選下方按鈕，或直接輸入文字指令。
        
🔥 熱門電影：
查詢目前熱門電影排行

🆕 最近上映：
查詢近期上映電影

🔍 搜尋電影：
可以直接輸入電影名稱，或輸入「搜尋電影 電影名稱」


例如：
灌籃高手
搜尋電影 灌籃高手`

const searchInstructionText = `🔍 搜尋電影

請直接輸入電影名稱，或在「搜尋電影」後面加上電影名稱。

例如：
灌籃高手
搜尋電影 灌籃高手`

bot.on('message', (event) => {
  if (event.message.type === 'text') {
    const text = event.message.text.trim()

    if (text === '熱門電影' || text === '🔥 熱門電影') {
      commandMovie(event, 'popular')
    } else if (text === '最近上映' || text === '🆕 最近上映') {
      commandMovie(event, 'nowPlaying')
    } else if (text.startsWith('搜尋電影')) {
      const keyword = text.replace('搜尋電影', '').trim()

      if (!keyword) {
        event.reply({
          type: 'text',
          text: searchInstructionText,
          quickReply: movieQuickReply(),
        })
        return
      }

      commandMovie(event, 'search', keyword)
    } else if (text === '使用說明' || text === '📝 使用說明') {
      event.reply({
        type: 'text',
        text: instructionText,
        quickReply: movieQuickReply(),
      })
    } else {
      commandMovie(event, 'search', text)
    }
  } else {
    event.reply({
      type: 'text',
      text: `❗ 目前我只能看懂文字訊息喔！

你可以點選下方按鈕，或輸入「使用說明」查看操作方式。`,
      quickReply: movieQuickReply(),
    })
  }
})

bot.listen('/', process.env.PORT || 3000, () => {
  console.log('機器人啟動')
})
