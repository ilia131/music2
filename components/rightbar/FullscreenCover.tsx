import { useDominantColor } from "@/hooks/player/useDominantColor";

type Props = {
  image: string;
  title: string;
  artist: string;
  onClose: () => void;
};

export default function FullscreenCover({
  image,
  title,
  artist,
  onClose,
}: Props) {
  const color = useDominantColor(image);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: `linear-gradient(180deg, ${color}, #000)`,
      }}
      onClick={onClose}
    >
      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />

      {/* glow */}
      <div
        className="absolute w-[500px] h-[500px] rounded-xl blur-3xl opacity-70"
        style={{
          background: color,
        }}
      />

      {/* content */}
      <div
        className="relative z-10 flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image}
          alt={title}
          className="w-80 h-80 object-cover rounded-xl shadow-2xl"
        />

        <div className="text-center">
          <p className="text-xl font-bold text-white">{title}</p>
          <p className="text-gray-300">{artist}</p>
        </div>

        <button 
        onClick={onClose}
        className="text-gray-400 hover:text-white text-sm">
          Close
        </button>
      </div>
    </div>
  );
}
