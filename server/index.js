import express from 'express';
import cors from 'cors';

const app = express()
app.use(cors());

app.use('/videos', express.static('video-streaming'))

app.listen(3000, () => {
  console.log('Video server running')
})
