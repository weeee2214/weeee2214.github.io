/**
 * ============================================================
 *  鳥｜飛鳥 · 夢幻鳥巢自介誌設定檔（config.js）
 * ============================================================
 *
 *  使用說明：
 *  1. 文字、連結、推坑筆記、安定名單、圖片與主題都在這裡修改。
 *     存檔後重新整理網頁就會套用！
 *  2. 更換封面海報 / 相簿圖片：
 *     把圖片放進 assets/images/ 資料夾（支援 .jpg / .png / .webp / .svg），
 *     在下方 profile.posterImage 或 chapters.links.gallery 填入對應路徑。
 *  3. 預設光影主題（theme.preset）：
 *     - "morning"  （日和粉彩：明亮溫暖象牙紙感，預設）
 *     - "dusk"     （暮光粉彩：煙燻紫粉與柔和玻璃質感）
 *     - "midnight" （星夜靜謐：深邃藍夜與微光閱讀感）
 *  4. 連結圖示 icon 可選：
 *     "facebook" | "x" | "instagram" | "plurk" | "threads" | "pixiv" |
 *     "discord" | "youtube" | "tiktok" | "github" | "mail" | "at" |
 *     "globe" | "music" | "shop" | "heart" | "sparkle"
 *  5. 連結項目填入 copyText: "要複製的帳號" 就會變成一鍵複製按鈕。
 */

window.SITE_CONFIG = {
  // ── 網頁基本資訊與頂部計日列 ────────────────────────────
  meta: {
    pageTitle: "鳥｜飛鳥 · 夢幻鳥巢自介誌",
    description: "鳥｜飛鳥的個人自介誌｜崩鐵波提歐夢女・巡海游俠推",
    faviconEmoji: "🪶",
    // 計日器設定（修改 startDate 即可更改起始日，支援 YYYY-MM-DD 或 YYYY/MM/DD）
    dayCounter: {
      startDate: "2026-11-20",
      label: "SINCE 2026/11/20"
    },
    timeZone: "Asia/Taipei",
    timeLabel: "TW"
  },

  // ── 主題與動態背景設定 ──────────────────────────────────
  theme: {
    // 固定使用「暮光」（可選："morning" | "dusk" | "midnight"）
    preset: "dusk",
    // 是否啟用背景緩慢飄浮的光點微粒
    enableParticles: true,
    // 是否在頂部顯示主題切換器（設為 false 即固定單一主題）
    showThemeSwitcher: false
  },

  // ── 左側畫報封面（手機版自動轉為橫幅封面）────────────────
  profile: {
    // 豎排日系編輯標記
    verticalLabel: "夢幻鳥巢 ╱ 個人檔案",
    // 自訂封面海報（留空 "" 會依主題自動套用內建風景畫報）
    posterImage: "./assets/images/cover.webp",
    // 封面裁切對焦點（可填 CSS object-position，例如 "50% 50%"）
    posterPosition: "50% 50%",
    posterPositionMobile: "50% 50%",
    posterAlt: "鳥｜飛鳥封面插畫",
    statusText: "巡海游俠推・歡迎入巢",
    name: "鳥｜飛鳥",
    handle: "@weeeeeeeee",
    tagline: "沒有理由不喜歡巡海游俠哇……\n崩鐵的某機甲牛仔的同事兼女友"
  },

  // ── 右側四章節內容（01 自介 / 02 坑單 / 03 須知 / 04 連結）──
  chapters: {
    // 01 ABOUT ME
    about: {
      code: "01",
      navLabel: "自介",
      title: "ABOUT ME",
      subtitle: "沒有雷任何坑，你不拒我我就不拒你ˊˋ",

      // 優先注意事項卡片（置頂提醒）
      notice: {
        title: "進入鳥巢前優先注意事項！",
        badge: "波提歐｜實彈空膛｜硝煙組｜X",
        items: [
          "有直戳我麻煩幫我置頂留言，或是自己家置頂留是不是匿名認識的，不太會通過直戳邀請。",
          "是崩鐵波提歐夢女。不介意是否有同嫁之好友，但比較介意是與對方交好的關係下來認識我；選拒友好之同擔、拒同嫁，沒有要求一人一戶但我只求尊重我。",
          "要分享同嫁有關貼文麻煩鎖我，也盡量不要把夢圈準則套在我身上，只想要在自己的夢幻鳥巢快樂的過活。"
        ]
      },

      lead: "20UP 生理女，是理工生，很艱難的在研究室匍匐前進，也是會自己手搓網頁跟畫圖送朋友圖的人類。",
      paragraphs: [
        "現生很忙所以偶爾消失很久很正常，有在努力調整中……",
        "蠻喜歡聊天的但傾向是朋友貼文底下聊天這樣，不至於社交悍匪但自認是 E 人，不太喜歡單方面互動。"
      ],
      facts: [
        { code: "NAME", label: "稱呼", value: "鳥｜飛鳥｜你要給愛稱也行" },
        { code: "INFO", label: "基本", value: "20UP・生理女・理工生" },
        { code: "TYPE", label: "個性", value: "自認 E 人・喜歡貼文下聊天" },
        { code: "PAIR", label: "夢向", value: "波提歐｜實彈空膛｜硝煙組" }
      ],
      quotesTitle: "鳥巢小語",
      quotes: [
        "沒有理由不喜歡巡海游俠哇……",
        "飛行的鳥終會回到牛仔身上",
        "沒有雷任何坑，你不拒我我就不拒你ˊˋ",
        "想了解我家可以踹開我家大門留言（置頂），入巢後跟我聊天看我夢向文",
        "當有人為了公義燃盡自己，遍布星海的同袍必將循光而至。"
      ]
    },

    // 02 坑單（三層式整理：主要活躍 / 作品推角 / 其他看過，支援分類篩選）
    likes: {
      code: "02",
      navLabel: "坑單",
      title: "FANDOMS & OSHI",
      subtitle: "目前主要活躍於崩鐵｜咒迴｜黑執事（從崩三開始玩）",
      categories: [
        { id: "all", label: "全部" },
        { id: "active", label: "主要活躍" },
        { id: "oshi", label: "作品推角" },
        { id: "watched", label: "其他看過" }
      ],
      sections: {
        active: { title: "主要活躍", en: "ACTIVE" },
        oshi: { title: "作品與推角", en: "OSHI & NOTES" },
        watched: { title: "其他看過作品", en: "WATCHED" }
      },
      items: [
        // 主要活躍（4 部）
        {
          label: "崩壞：星穹鐵道",
          category: "active",
          tag: "主坑 · 遊戲",
          featured: true,
          note: "主推波提歐\n副推不死途 / 加拉赫 / 十二黃金裔"
        },
        {
          label: "咒術迴戰",
          category: "active",
          tag: "動漫",
          note: "主推伏黑甚爾 / 家入硝子"
        },
        {
          label: "黑執事",
          category: "active",
          tag: "動漫",
          note: "主推SNAKE / 文森特・凡多姆海伍\n副推葬儀社"
        },
        {
          label: "崩壞 3rd",
          category: "active",
          tag: "入坑起點",
          note: "入坑起點\n主推逐火十三英傑"
        },

        // 作品推角（10 部，依媒介排序）
        {
          label: "排球少年",
          category: "oshi",
          tag: "動漫",
          note: "主推木兔光太郎 / 福永招平"
        },
        {
          label: "魔法水果籃",
          category: "oshi",
          tag: "動漫",
          note: "主推草摩紫吳 / 本田今日子"
        },
        {
          label: "關於我轉生變成史萊姆這檔事",
          category: "oshi",
          tag: "動漫",
          note: "主推克魯西斯 / 蒼影"
        },
        {
          label: "在魔王城說晚安",
          category: "oshi",
          tag: "動漫",
          note: "主推栖夜 / 惡魔修道士"
        },
        {
          label: "能幹貓今天也很憂鬱",
          category: "oshi",
          tag: "動漫",
          note: "主推諭吉"
        },
        {
          label: "魔導少年",
          category: "oshi",
          tag: "動漫",
          note: "我們是妖精尾巴TT...百年任務我們露西終於又加強了"
        },
        {
          label: "偶像夢幻季",
          category: "oshi",
          tag: "音遊",
          note: "EDEN團推人"
        },
        {
          label: "靈籠",
          category: "oshi",
          tag: "國漫",
          note: "主推墨城 / 烏蘭麥朵\n法科第一季尾我哭死，目前有籌措墨城關係向創作"
        },
        {
          label: "斗羅大陸1",
          category: "oshi",
          tag: "國漫",
          note: "七怪就是最好的"
        },
        {
          label: "瑯琊榜",
          category: "oshi",
          tag: "陸劇",
          note: "主吃靖蘇\n主推蒙摯 / 穆青\n副推飛流 / 藺晨"
        },

        // 其他看過（8 部；補上 note 後會自動升級到上方「作品與推角」）
        { label: "進擊的巨人", category: "watched", note: "" },
        { label: "我推的孩子", category: "watched", note: "" },
        { label: "刀劍神域", category: "watched", note: "" },
        { label: "來自深淵", category: "watched", note: "" },
        { label: "終末的女武神", category: "watched", note: "" },
        { label: "賣藥郎", category: "watched", note: "" },
        { label: "轉生成蜘蛛娘又怎樣", category: "watched", note: "" },
        { label: "我想成為影之強者", category: "watched", note: "" }
      ],
      footerNote: "有蠻多ㄉ還在慢慢整理但基本都有看過 原諒我吧我放一個就要打開電腦TT"
    },

    // 03 夢向（波提歐 × 飛鳥專屬頁）
    yume: {
      code: "03",
      navLabel: "夢向",
      title: "YUME ARCHIVE",
      subtitle: "波提歐 × 飛鳥｜實彈空膛｜硝煙組",

      // 雙人主卡片
      pairCard: {
        title: "BOOTHILL × RULETKA",
        subtitle: "波提歐 × 飛鳥",
        tags: ["實彈空膛", "硝煙組", "X", "同事兼女友"],
        motto: "沒有理由不喜歡巡海游俠哇……只想要在自己的夢幻鳥巢快樂的過活。"
      },

      // 雙欄角色 / 夢主設定卡
      profiles: [
        {
          role: "CANON",
          name: "波提歐 · Boothill",
          summary: "巡海遊俠",
          details: [
            "巡獵命途 物理"
          ]
        },
        {
          role: "ME",
          name: "Ruletka",
          summary: "巡海遊俠",
          details: [
            "虛無命途 量子"
          ]
        }
      ],
      highlights: {
        title: "關係設定",
        items: [
          "關係定位：某機甲牛仔的同事兼女友",
          "組別名稱：實彈空膛｜硝煙組｜X",
        ]
      },
      galleryTitle: "夢向圖牆",
      gallery: [
        { src: "./assets/images/yume-1.gif", title: "©️ JJ4M4", caption: "真的很萌阿", position: "50% 50%" },
        { src: "./assets/images/yume-2.png", title: "©️ 妍咪", caption: "紅頂黑酥絨 ✦", fit: "contain", lightBg: true },
        { src: "./assets/images/yume-3.webp", title: "©️ 당나구", caption: "狗咖", position: "50% 14%", lightBg: true }
      ],

      footerNote: "想了解我家可以踹開我家大門留言（置頂） ✦"
    },

    // 04 須知（雷點 / 你可能不喜歡的 / 安定名單）
    note: {
      code: "04",
      navLabel: "須知",
      title: "BOUNDARIES & STABILITY",
      subtitle: "雷點・你可能不喜歡的・安定名單",

      boundaryTitle: "雷｜我不太能接受的",
      boundary: [
        "無理智粉絲",
        "放驚悚圖片不防雷（偽人那類）",
        "踩A捧B",
        "夢向交友"
      ],

      welcomeTitle: "你可能不喜歡的",
      welcome: [
        "常使用注音文",
        "髒話單蠻少講的",
        "小黃臉（不會使用月亮臉）",
        "偶爾錯字",
        "熟識後會稱呼你寶寶老婆"
      ],

      // 安定 / 偏愛名單（空陣列會自動隱藏，之後有新增直接填進去即可）
      stability: {
        title: "安定 / 偏愛",
        note: "我安定你 ≠ 你安定我",
        groups: [
          {
            title: "安定 · 崩鐵愛夢",
            items: [
              "龍晶｜花綻組｜晶生薇你｜",
              "不死徒｜尋星組"
            ]
          },
          {
            title: "安定 · 原神愛夢",
            items: [
              "神里綾人｜餘生組｜潮汐歸鄉｜",
              "多托雷｜餘燼組｜永墜此間｜"
            ]
          },
          {
            title: "偏愛",
            items: [
              // 之後想新增偏愛對象，取消註解填寫即可：
              // "角色 / 名稱"
            ]
          }
        ]
      },

      footerNote: "沒有雷任何坑，你不拒我我就不拒你ˊˋ"
    },

    // 05 連結、入巢邀請、相簿預留位與圖片感謝
    links: {
      code: "05",
      navLabel: "連結",
      title: "LINKS & CREDITS",
      subtitle: "好哩目前先這樣 希望可以認識到更多朋友和同好",
      groups: [
        {
          title: "主要聯絡",
          items: [
            {
              label: "Facebook",
              sublabel: "想認識歡迎到置頂留言 ˊˋ",
              url: "https://www.facebook.com/share/1FuRHtAc7z/?mibextid=wwXIfr",
              icon: "facebook"
            }
            // 之後想新增其他平台或一鍵複製帳號，取消註解修改即可：
            // { label: "Plurk 噗浪", sublabel: "@你的ID", url: "https://www.plurk.com/", icon: "plurk" },
            // { label: "Instagram", sublabel: "@你的ID", url: "https://www.instagram.com/", icon: "instagram" },
            // { label: "X (Twitter)", sublabel: "@你的ID", url: "https://x.com/", icon: "x" },
            // { label: "Discord", sublabel: "點擊複製 ID", copyText: "你的DiscordID", icon: "discord" }
          ]
        }
      ],

      closingCard: {
        title: "入巢邀請",
        lines: [
          "想認識可以到置頂留言，若看到我戳過去大概就是祖克在搞。",
          "想了解我家可以踹開我家大門置頂留言，入巢後跟我聊天看我夢向文",
          "希望可以認識你ˊˋ"
        ],
        image: "./assets/images/invite.jpg",
        imageAlt: "波提歐與飛鳥插畫",
        imagePosition: "50% 15%",
        imageTitle: "入巢邀請"
      },

      // 圖片預留相簿（之後把圖片放到 assets/images/ 再填進下面即可自動顯示 3 欄相簿）
      galleryTitle: "夢幻鳥巢相簿",
      gallery: [
        // { src: "./assets/images/pic1.png", caption: "©️ 繪師署名" },
        // { src: "./assets/images/pic2.png", caption: "©️ 繪師署名" },
        // { src: "./assets/images/pic3.png", caption: "©️ 繪師署名" }
      ],

      creditsTitle: "圖片感謝",
      credits: [
        "©️ RENG",
        "©️ R3",
      ]
    }
  },

  // ── 頁尾文字 ────────────────────────────────────────────
  footer: {
    text: "© 2026 鳥｜飛鳥 · 夢幻鳥巢"
  }
};
