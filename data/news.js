/* NEWS。上に1件ずつ足す（日付順に自動で並ぶ）

   date     日付 "2026-11-29"
   title    題名
   body     本文
   live     本番なら true（本番前は残り日数が出る）
   venue    会場
   setlist  曲 ["曲1", "曲2"]
   poster   フライヤー "images/news/2026-11-29.jpg"

   venue、setlist、poster は無ければ書かない */
window.DMO_NEWS = [

  {
    date: "2027-01-01",
    title: "公式サイトを公開しました",
    body: "Drivin' Music Orchestraの公式サイトを公開しました！本番の告知と活動の記録は、このページとSNSでお知らせします！"
  },

  {
    date: "2026-12-21",
    title: "録音会を行いました",
    body: "2027年3月のリサイタルに向けて、録音会を行いました！"
  },

  {
    date: "2026-11-29",
    live: true,
    title: "科学大対バンに出演しました",
    venue: "東京科学大学 大岡山キャンパス 70周年記念講堂",
    poster: "images/news/2026-11-29.jpg",
    body: "旧東京工業大学のLos Guaracherosと、旧東京医科歯科大学のDMO。今は同じ東京科学大学の2バンドで、対バンライブを行いました！お越しいただいた皆様、ありがとうございました！"
  },

  {
    date: "2026-11-08",
    live: true,
    title: "鳳祭に出演しました",
    venue: "専修大学 生田キャンパス 1号館114教室",
    poster: "images/news/2026-11-08.jpg",
    body: "専修大学の学園祭「鳳祭」で、Green Sounds Orchestraの「Jazz喫茶」にゲストバンドとして出演しました！お越しいただいた皆様、ありがとうございました！"
  },

  {
    date: "2026-10-18",
    live: true,
    title: "お茶の水祭に出演しました",
    venue: "東京科学大学 湯島キャンパス 5号館6階 体育館ステージ",
    setlist: ["Rat Race", "Back to the Apple", "Moonlight Serenade", "Samba del Gringo", "Good News"],
    poster: "images/news/2026-10-18.jpg",
    body: "DMOの活動場所、湯島キャンパスの学園祭「第75回お茶の水祭」で、5曲を演奏しました！お越しいただいた皆様、ありがとうございました！"
  },

  {
    date: "2026-10-10",
    live: true,
    title: "工大祭に出演しました",
    venue: "東京科学大学 大岡山キャンパス 西講義棟1-401",
    setlist: ["Rat Race", "Back to the Apple", "Moonlight Serenade", "Samba del Gringo", "Good News"],
    poster: "images/news/2026-10-10.jpg",
    body: "大岡山キャンパスの学園祭「工大祭2026」で、Los Guaracherosの「ロスガラ喫茶」に出演しました！「Rat Race」や「Samba del Gringo」など5曲を演奏しました！お越しいただいた皆様、ありがとうございました！"
  },

  {
    date: "2026-07-26",
    live: true,
    title: "ドミノ対バンに出演しました",
    venue: "江古田BUDDY",
    poster: "images/news/2026-07-26.jpg",
    body: "Drivin'の「ド」、Midnight Sounds Jazz Orchestraの「ミ」、Noctis Jazz Ensembleの「ノ」で、ドミノ対バン！3バンドで江古田BUDDYに出演しました！お越しいただいた皆様、ありがとうございました！"
  },

  {
    date: "2026-06-28",
    live: true,
    title: "Cassiopea 2026に出演しました",
    venue: "成蹊大学 4号館ホール",
    setlist: ["Hay Burner", "Moonlight Serenade", "Strike Up the Band", "I'll Never Smile Again"],
    poster: "images/news/2026-06-28.jpg",
    body: "成蹊大学で行われた「Cassiopea 2026」で、「Hay Burner」や「Moonlight Serenade」など4曲を演奏しました！お越しいただいた皆様、ありがとうございました！"
  },

  {
    date: "2026-04-26",
    live: true,
    title: "医音連のライブに出演しました",
    venue: "赤坂B-flat",
    body: "同好会になった4月に、赤坂B-flatで行われた医音連のライブに出演しました！お越しいただいた皆様、ありがとうございました！"
  }

];
