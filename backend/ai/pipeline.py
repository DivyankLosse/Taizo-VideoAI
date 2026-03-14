import asyncio
from typing import Optional
from ai.script_generator import ScriptGenerator
from ai.tts_engine import TTSEngine
from ai.broll_engine import BRollEngine
from ai.caption_engine import CaptionEngine
from ai.compositor import VideoCompositor

class VideoGenerationPipeline:
    def __init__(self):
        self.script_gen = ScriptGenerator()
        self.tts = TTSEngine()
        self.broll = BRollEngine()
        self.captioning = CaptionEngine()
        self.compositor = VideoCompositor(output_dir="/tmp/taizo")

    async def generate_short(self, prompt: str, style: str = "tiktok_trending") -> str:
        """
        Orchestrates the entire generation pipeline:
        1. Script -> 2. Voiceover & B-Roll (Parallel) -> 3. Captions -> 4. Composite -> 5. Return Video
        """
        print(f"--- Starting Pipeline for: {prompt} \n")
        
        # 1. Script Generation
        print("1. Generating Script...")
        script = await self.script_gen.generate_script(prompt, style=style)
        
        # Extract b-roll keywords and full text
        keywords = [scene.broll_keyword for scene in script.scenes]
        full_text = " ".join([scene.narration for scene in script.scenes])
        
        # 2. Parallel Voiceover and B-Roll fetching
        print("2. Generating TTS and fetching B-Roll...")
        tts_task = asyncio.create_task(self.tts.generate_voiceover(full_text))
        broll_task = asyncio.create_task(self.broll.fetch_stock_videos(keywords, count_per_keyword=1))
        
        audio_path, broll_urls_dict = await asyncio.gather(tts_task, broll_task)
        
        # We just need the actual video URLs to download
        broll_urls = []
        for kw, urls in broll_urls_dict.items():
            broll_urls.extend(urls)
            
        print(f"Fetched {len(broll_urls)} b-roll clips.")
        
        # 3. Caption Generation
        print("3. Generating Captions...")
        captions = await self.captioning.generate_captions(audio_path)
        
        # 4. For the purpose of FFmpeg, we actually need to download the B-Roll URLs locally first
        # In this mock-up of the pipeline we assume a download manager handles this part
        # Let's stub the downloaded files for now, as we're mocking the actual network fetch for large files
        downloaded_broll_files = [] 
        # TODO: Implement an aiohttp flow to download broll_urls to /tmp/taizo
        
        # 5. Compositing
        print("4. Compositing Video...")
        # (Commented out until download manager is implemented)
        # final_video_path = self.compositor.composite(downloaded_broll_files, audio_path, captions)
        
        print(f"--- Pipeline Finished. Hook: {script.hook}")
        return "mock_generated_video_path.mp4"
