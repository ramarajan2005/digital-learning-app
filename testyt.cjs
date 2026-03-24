const https = require('https');
const ids = ['KNAWp2cw6k', 'RBSGKlAvoiM', 'TzjeA04Dng0', 'a9__D53WsUs', 'bPVaOlJ6ln0', 'bMknfKXIFA8', 'OqjJ7HbQ9IM', 'JMUxmLyrhSk', 'zK3Zq1Gg13o', '4iN35Oubr0M', 'b5SqYoO4VUs', '7RhhEA2iK5U', 'N3bE9E_50Yw', 'O5nek1VqGNw', 't8vEEDbFq1w', 'aFO4P0nqiNE', 'YmB91zPZqfE'];
ids.forEach(id => {
  https.get('https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=' + id + '&format=json', (res) => {
    console.log(id + ': ' + res.statusCode);
  }).on('error', e => console.error(e));
});
