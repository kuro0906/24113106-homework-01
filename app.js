const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.resolve(__dirname, 'views'));

const heroes = ['關羽', '張飛', '趙雲', '馬超', '黃忠', '諸葛亮', '周瑜', '呂布'];
const studentId = '學號：s24113106'; // 請改成自己的學號

app.get('/hero', (req, res) => {
  res.render('hero', {
    title: '三國英雄清單',
    heroes,
    studentId
  });
});

app.listen(port, () => {
  console.log(`伺服器運作中：http://localhost:${port}/hero`);
});
