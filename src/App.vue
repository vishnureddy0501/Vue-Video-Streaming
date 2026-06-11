<template>
  <div>
    <h2>🔥 Smooth Video Streaming</h2>
    <VideoPlayer :src="url" />
  </div>
</template>

<script>
import VideoPlayer from './VideoPlayer.vue'

export default {
  components: { VideoPlayer, StarRating },
  data () {
    return {
      url: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
      url1: 'http://localhost:3000/videos/master.m3u8',
    }
  }
}
</script>
