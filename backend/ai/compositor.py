import ffmpeg
import os
import uuid
import tempfile

class VideoCompositor:
    def __init__(self, output_dir: str = "/tmp"):
        self.output_dir = output_dir
        os.makedirs(self.output_dir, exist_ok=True)

    def generate_dummy_srt(self, captions: list, filepath: str):
        """
        Creates an SRT file from the whisper words output.
        Format:
        1
        00:00:00,000 --> 00:00:01,000
        Word
        """
        def format_time(seconds):
            hours = int(seconds // 3600)
            minutes = int((seconds % 3600) // 60)
            sec = int(seconds % 60)
            ms = int((seconds * 1000) % 1000)
            return f"{hours:02d}:{minutes:02d}:{sec:02d},{ms:03d}"

        with open(filepath, "w") as f:
            for i, w in enumerate(captions):
                # We skip missing start/end times if any
                start = format_time(w.get("start", 0))
                end = format_time(w.get("end", 0))
                
                f.write(f"{i+1}\n")
                f.write(f"{start} --> {end}\n")
                f.write(f"{w.get('word', '')}\n\n")

    def composite(self, broll_files: list, audio_file: str, captions: list) -> str:
        """
        Takes downloaded B-roll paths, the MP3 voiceover, and words array.
        Stitches them into a final 9:16 vertical video with captions.
        Returns the path to the completed MP4.
        """
        output_path = os.path.join(self.output_dir, f"final_{uuid.uuid4().hex[:8]}.mp4")
        
        # 1. Scale and crop B-rolls to 9:16 (1080x1920)
        # 2. Concat them
        # 3. Add audio
        # 4. Burn subtitles
        
        # If we have no broll, we abort early
        if not broll_files:
            raise ValueError("No b-roll clips provided to composite.")

        # In a real heavy implementation, you'd calculate exact durations for each b-roll clip 
        # to match the total audio length. For this MVP plan, we just concatenate whatever is given.
        
        streams = []
        for bf in broll_files:
            # Load video, scale to fill 1080x1920, and crop center
            v = ffmpeg.input(bf)
            # scale and crop to 1080x1920 (TikTok format)
            v = ffmpeg.filter(v, 'scale', width=1080, height=1920, force_original_aspect_ratio='increase')
            v = ffmpeg.filter(v, 'crop', w=1080, h=1920)
            streams.append(v)
            
        if len(streams) > 1:
            concat_v = ffmpeg.concat(*streams, v=1, a=0)
        else:
            concat_v = streams[0]

        audio = ffmpeg.input(audio_file)

        # Handle Subtitles
        # FFmpeg requires an actual subtitle file (like .srt or .ass) to burn into the video
        srt_path = os.path.join(self.output_dir, f"sub_{uuid.uuid4().hex[:8]}.srt")
        self.generate_dummy_srt(captions, srt_path)
        
        # We use subtitles filter. Note: This requires ffmpeg to be compiled with libass
        # Assuming standard ffmpeg installation here.
        # Escape path for filter
        escaped_srt_path = srt_path.replace("\\", "/") # If windows
        concat_v = ffmpeg.filter(concat_v, 'subtitles', escaped_srt_path, force_style="FontSize=24,PrimaryColour=&H00FFFF,Bold=1,MarginV=150")

        # We take the shortest of the video concat and the audio
        out = ffmpeg.output(concat_v, audio, output_path, vcodec='libx264', acodec='aac', shortest=None)
        
        try:
            # Overwrite output = -y
            ffmpeg.run(out, overwrite_output=True, quiet=True)
            return output_path
        except ffmpeg.Error as e:
            print(f"FFmpeg composite error: {e.stderr.decode('utf8', errors='ignore') if e.stderr else str(e)}")
            raise e
