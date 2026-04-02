import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import VideoCard from '../components/VideoCard';
import VideoModal from '../components/VideoModal';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || '';

async function searchYouTube(query) {
  if (!API_KEY) {
    throw new Error('Chưa cấu hình YouTube API Key. Xem hướng dẫn trong README.md.');
  }
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=12&q=${encodeURIComponent(query)}&type=video&key=${API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Lỗi API: ${res.status}`);
  }
  const data = await res.json();
  return (data.items || []).map((item) => ({
    videoId: item.id.videoId,
    title: item.snippet.title,
    thumbnail: item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url,
    channelTitle: item.snippet.channelTitle,
  }));
}

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  const handleSearch = async (query) => {
    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const results = await searchYouTube(query);
      setVideos(results);
    } catch (err) {
      setError(err.message);
      setVideos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 pb-12">
      {/* Hero */}
      <div className="bg-gradient-to-b from-gray-900 to-gray-950 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Tìm kiếm video <span className="text-red-500">YouTube</span>
          </h1>
          <p className="text-gray-400 text-sm mb-8">Nhập từ khóa để tìm kiếm hàng triệu video</p>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* Error */}
        {error && (
          <div className="mb-6 px-4 py-3 bg-red-900/40 border border-red-700 text-red-300 rounded-lg text-sm max-w-2xl mx-auto">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* No results */}
        {!loading && searched && videos.length === 0 && !error && (
          <div className="text-center py-20 text-gray-500">
            Không tìm thấy kết quả nào.
          </div>
        )}

        {/* Empty state */}
        {!loading && !searched && (
          <div className="text-center py-20 text-gray-600">
            <svg className="w-16 h-16 mx-auto mb-4 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <p>Hãy nhập từ khóa để bắt đầu tìm kiếm</p>
          </div>
        )}

        {/* Grid */}
        {!loading && videos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {videos.map((video) => (
              <VideoCard key={video.videoId} video={video} onPlay={setActiveVideo} />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
