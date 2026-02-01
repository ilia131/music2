type Props = {
    progress: number;
    onSeek: (percent: number) => void;
  };
  
  export function ProgressBar({ progress, onSeek }: Props) {
    return (
      <div
        data-testid="progress-bar"
        className="w-full h-1 bg-zinc-700 rounded cursor-pointer"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          onSeek((e.clientX - rect.left) / rect.width);
        }}
      >
        <div
          data-testid="progress-filled"
          className="h-1 bg-green-500 rounded"
          style={{ width: `${progress}%` }}
        />
      </div>
    );
  }
  