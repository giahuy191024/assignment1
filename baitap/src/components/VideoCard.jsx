import { useAuth } from '../contexts/AuthContext';

export default function VideoCard({ video, onPlay }) {
  const { currentUser, addFavorite, removeFavorite, isFavorite } = useAuth();
  const { videoId, title, thumbnail, channelTitle } = video;
  const liked = isFavorite(videoId);

  const handleFavorite = (e) => {
    e.stopPropagation();
    if (!currentUser) {
      alert('Bạn cần đăng nhập để lưu video yêu thích!');
      return;
    }
    if (liked) {
      removeFavorite(videoId);
    } else {
      addFavorite({ videoId, title, thumbnail, channelTitle });
    }
  };

  return (
    <div
      className="bg-gray-900 rounded-xl overflow-hidden cursor-pointer group hover:ring-2 hover:ring-red-600 transition-all"
      onClick={() => onPlay(video)}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
          <svg className="w-14 h-14 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <button
          onClick={handleFavorite}
          title={liked ? 'Xóa khỏi yêu thích' : 'Thêm vào yêu thích'}
          className={`absolute top-2 right-2 p-1.5 rounded-full transition ${
            liked ? 'bg-red-600 text-white' : 'bg-black/60 text-white hover:bg-red-600'
          }`}
        >
          <svg className="w-4 h-4" fill={liked ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      <div className="p-3">
        <h3 className="text-white text-sm font-medium line-clamp-2 leading-snug mb-1">{title}</h3>
        <p className="text-gray-400 text-xs">{channelTitle}</p>
      </div>
    </div>
  );
}
