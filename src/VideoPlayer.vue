<template>
	<div class="video-wrapper">
	  <video
		ref="video"
		class="plyr"
		controls
		playsinline
	  ></video>
	</div>
  </template>
  
  <script>
  import Hls from 'hls.js'
  import Plyr from 'plyr'
  import 'plyr/dist/plyr.css'
  
  export default {
	name: 'VideoPlayer',
  
	props: {
	  src: {
		type: String,
		required: true
	  }
	},
  
	mounted () {
	  const video = this.$refs.video
  
	  const player = new Plyr(video, {
		controls: [
		  'play',
		  'progress',
		  'current-time',
		  'mute',
		  'volume',
		  'settings',
		  'fullscreen'
		],
		settings: ['quality', 'speed'],
		speed: { selected: 1, options: [0.5, 1, 1.5, 2] }
	  })
  
	  if (Hls.isSupported()) {
		const hls = new Hls({
		  enableWorker: true,
		  lowLatencyMode: true,
		  backBufferLength: 90
		})
  
		hls.loadSource(this.src)
		hls.attachMedia(video)
  
		hls.on(Hls.Events.MANIFEST_PARSED, () => {
		  const qualities = hls.levels.map(l => l.height)
  
		  player.options.quality = {
			default: qualities[qualities.length - 1],
			options: qualities,
			forced: true,
			onChange: q => {
			  hls.levels.forEach((level, index) => {
				if (level.height === q) {
				  hls.currentLevel = index
				}
			  })
			}
		  }
		})
	  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
		video.src = this.src
	  }
	}
  }
  </script>
  
  <style scoped>
  .video-wrapper {
	max-width: 900px;
	margin: auto;
  }
  </style>
  