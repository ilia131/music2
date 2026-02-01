const FilterButton = ({
    label,
    active = false,
    width,
  }: {
    label: string;
    active?: boolean;
    width: string;
  }) => {
    return (
      <div
        className={`
          h-8.5 ${width}
          rounded-[19px]
          flex items-center justify-center
          text-[14px]
          ${active
            ? "bg-[#1FD660] text-black/70 font-medium"
            : "bg-[rgba(41,41,41,0.82)] text-white/85 font-normal"}
        `}
      >
        {label}
      </div>
    );
  };

export default FilterButton