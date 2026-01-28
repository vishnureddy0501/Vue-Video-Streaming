<template>
	<div class="video-container">
		<!-- Video -->
		<video ref="video" class="plyr-video" playsinline preload="metadata"></video>
		<!-- Center Play Button -->
		<button v-if="showCenterPlay" class="center-play-btn" @click="togglePlay">
			<Play />
		</button>
	</div>
</template>

<script>
import Hls from 'hls.js'
import Plyr from 'plyr'
import 'plyr/dist/plyr.css'
import { Play } from 'lucide-vue-next';

export default {
	name: 'VideoPlayer',
	components: {
		Play
	},
	props: {
		src: {
			type: String,
			required: true
		}
	},
	data() {
		return {
			player: null,
			hls: null,
			showCenterPlay: true
		}
	},
	mounted() {
		const video = this.$refs.video

		if (Hls.isSupported()) {
			this.hls = new Hls({
				enableWorker: true,
				lowLatencyMode: true,
				backBufferLength: 90
			})

			this.hls.loadSource(this.src)
			this.hls.attachMedia(video)

			this.hls.on(Hls.Events.MANIFEST_PARSED, () => {
				const qualities = this.hls.levels
					.map(level => level.height)
					.filter(Boolean)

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
					seekTime: 15,
					settings: ['quality', 'speed'],
					speed: {
						selected: 1,
						options: [0.5, 1, 1.25, 1.5, 2]
					},
					quality: {
						default: qualities[qualities.length - 1],
						options: qualities,
						forced: true,
						onChange: this.changeQuality
					}
				})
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
		togglePlay() {
			this.player.togglePlay()
		},
		changeQuality(quality) {
			this.hls.levels.forEach((level, index) => {
				if (level.height === quality) {
					this.hls.currentLevel = index
				}
			})
		}
	},
	beforeDestroy() {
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
	max-width: 56.25rem;
	margin: 1.25rem auto;
	background: #000;
	border-radius: 0.5rem;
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
    width: 4rem;
    height: 4rem;
    display: flex;
    font-size: 3rem;
    align-items: center;
    border-radius: 50%;
    justify-content: center;
    border: none;
    background: rgba(0, 0, 0, 0.6);
    color: white;
    cursor: pointer;
    z-index: 10;
    padding: 0;
    transition: background 0.2s ease;
}

.center-play-btn:hover {
	background: rgba(0, 0, 0, 0.8);
}
</style>