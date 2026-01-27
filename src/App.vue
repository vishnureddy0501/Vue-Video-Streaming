<template>
  <div>
    <h2>🔥 Smooth Video Streaming</h2>
    <VideoPlayer src="http://localhost:3000/videos/master.m3u8" />
  </div>
</template>

<script>
import VideoPlayer from './VideoPlayer.vue'

export default {
  components: { VideoPlayer }
}
</script>
