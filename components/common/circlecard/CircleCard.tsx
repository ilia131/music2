import Image from "next/image";


export default function CircleCard({ item }: any) {
    return (
      <div className="flex flex-col items-center gap-2 hover:bg-zinc-800 p-3 rounded-lg">
        <Image 
          width={112}
          height={112}
          alt="image"
          src={item.image}
          className="w-28 h-28 rounded-full object-cover"
        />
        <p className="font-semibold">{item.name}</p>
        <p className="text-sm text-gray-400">Artist</p>
      </div>
    );
  }
  