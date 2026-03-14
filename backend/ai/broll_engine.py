import os
import aiohttp
import uuid
from typing import List

class BRollEngine:
    def __init__(self):
        self.api_key = os.getenv("PIXABAY_API_KEY", "")
        self.base_url = "https://pixabay.com/api/videos/"

    async def fetch_stock_videos(self, keywords: List[str], count_per_keyword: int = 2) -> dict:
        """
        Fetches stock video URLs from Pixabay based on search keywords.
        """
        if not self.api_key:
            print("WARNING: No PIXABAY_API_KEY set. Returning empty b-roll.")
            return {k: [] for k in keywords}

        results = {}
        async with aiohttp.ClientSession() as session:
            for kw in keywords:
                # Ask for vertical videos for Shorts/Reels/TikTok
                params = {
                    "key": self.api_key,
                    "q": kw,
                    "per_page": 5, 
                }
                
                try:
                    async with session.get(self.base_url, params=params) as response:
                        if response.status == 200:
                            data = await response.json()
                            videos = data.get("hits", [])
                            
                            # Filter for vertical or grab the largest file
                            urls = []
                            for v in videos[:count_per_keyword]:
                                # Pixabay provides different sizes
                                # We try to grab 'large' or 'medium'
                                v_info = v.get("videos", {}).get("large", {}).get("url")
                                if not v_info:
                                    v_info = v.get("videos", {}).get("medium", {}).get("url")
                                if v_info:
                                    urls.append(v_info)
                                    
                            results[kw] = urls
                        else:
                            print(f"Pixabay API error for {kw}: Status {response.status}")
                            results[kw] = []
                except Exception as e:
                    print(f"Request failed for {kw}: {str(e)}")
                    results[kw] = []
                    
        return results
