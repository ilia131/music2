import Image from "next/image";

export default function SquareCard({ item }: any) {
    return (
      <div className="hover:bg-zinc-800 p-3 rounded-lg">
        <Image
          src={item.image}
          width={22}
          height={22}
          alt="ee"
          className="w-full rounded mb-2"
        />
        <p className="font-semibold">{item.title}</p>
      </div>
    );
  }
  