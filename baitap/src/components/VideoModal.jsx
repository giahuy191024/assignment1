import { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function VideoModal({ video, onClose }) {
  const { currentUser, addFavorite, removeFavorite, isFavorite } = useAuth();
  const navigate = useNavigate();

  const liked = video ? isFavorite(video.videoId) : false;

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!video) return null;

  const handleFavorite = () => {
    if (!currentUser) {
      navigate('/login', { state: { message: 'Bạn cần đăng nhập để lưu video yêu thích.', from: '/' } });
      onClose();
      return;
    }
    if (liked) {
      removeFavorite(video.videoId);
    } else {
      addFavorite({
        videoId: video.videoId,
        title: video.title,
        thumbnail: video.thumbnail,
        channelTitle: video.channelTitle,
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 rounded-2xl overflow-hidden w-full max-w-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Video iframe */}
        <div className="aspect-video w-full">
          <iframe
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0`}
            title={video.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Info */}
        <div className="p-4 flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-white font-semibold text-base leading-snug line-clamp-2">{video.title}</h2>
            <p className="text-gray-400 text-sm mt-1">{video.channelTitle}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleFavorite}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${
                liked
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-gray-800 text-gray-300 hover:bg-red-600 hover:text-white'
              }`}
            >
              <svg
                className="w-4 h-4"
                fill={liked ? 'currentColor' : 'none'}
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {liked ? 'Đã yêu thích' : 'Yêu thích'}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white transition"
              title="Đóng"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
