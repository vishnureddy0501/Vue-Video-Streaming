<template>
	<div class="video-container">
	  <!-- Video -->
	  <video
		ref="video"
		class="plyr-video"
		playsinline
		preload="metadata"
	  ></video>
  
	  <!-- Center Play Button -->
	  <button
		v-if="showCenterPlay"
		class="center-play-btn"
		@click="togglePlay"
	  >
		▶
	  </button>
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
  
	data () {
	  return {
		player: null,
		hls: null,
		showCenterPlay: true
	  }
	},
  
	mounted () {
	  const video = this.$refs.video
  
	  // Initialize Plyr
	  this.player = new Plyr(video, {
		controls: [
		  'rewind',
		  'play',
		  'fast-forward',
		  'progress',
		  'current-time',
		  'mute',
		  'volume',
		  'settings',
		  'fullscreen'
		],
		seekTime: 15, // 👈 15s forward/backward
		settings: ['quality', 'speed'],
		speed: {
		  selected: 1,
		  options: [0.5, 1, 1.25, 1.5, 2]
		}
	  })
  
	  // HLS support
	  if (Hls.isSupported()) {
		console.log("hsl supported");
		this.hls = new Hls({
		  enableWorker: true,
		  lowLatencyMode: true,
		  backBufferLength: 90
		})
  
		this.hls.loadSource(this.src)
		this.hls.attachMedia(video)
  
		this.hls.on(Hls.Events.MANIFEST_PARSED, () => {
			console.log(JSON.stringify(this.hls.levels));
			const qualities = this.hls.levels
				.map(level => level.height)
				.filter(Boolean)

			this.player.options.quality = {
				default: qualities[qualities.length - 1],
				options: qualities,
				forced: true,
				onChange: this.changeQuality
			}

			this.player.options.settings = ['quality', 'speed']
		})

	  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
		video.src = this.src
	  }
  
	  // Center play button toggle
	  video.addEventListener('play', () => {
		this.showCenterPlay = false
	  })
  
	  video.addEventListener('pause', () => {
		this.showCenterPlay = true
	  })
	},
  
	methods: {
	  togglePlay () {
		this.player.togglePlay()
	  },
  
	  changeQuality (quality) {
		this.hls.levels.forEach((level, index) => {
		  if (level.height === quality) {
			this.hls.currentLevel = index
		  }
		})
	  }
	},
  
	beforeDestroy () {
	  if (this.hls) {
		this.hls.destroy()
	  }
	  if (this.player) {
		this.player.destroy()
	  }
	}
  }
  </script>
  
  <style scoped>
  .video-container {
	position: relative;
	max-width: 900px;
	margin: 20px auto;
	background: #000;
	border-radius: 8px;
	overflow: hidden;
  }
  
  /* Plyr video */
  .plyr-video {
	width: 100%;
	height: auto;
  }
  
  /* Center Play Button */
  .center-play-btn {
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 90px;
	height: 90px;
	font-size: 48px;
	border-radius: 50%;
	border: none;
	background: rgba(0, 0, 0, 0.6);
	color: white;
	cursor: pointer;
	z-index: 10;
	transition: background 0.2s ease;
  }
  
  .center-play-btn:hover {
	background: rgba(0, 0, 0, 0.8);
  }
  </style>
  