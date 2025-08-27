// src/components/IconMaskTile.tsx
type Props = {
  icon: string;
  label: string;
  onClick?: () => void;
  size?: "lg" | "md";
};

export default function IconMaskTile({ icon, label, onClick, size = "lg" }: Props) {
  const iconSize = size === "lg" ? "w-20 h-20 mb-4" : "w-16 h-16 mb-3";

  return (
    <button
      onClick={onClick}
      className="group bg-surface/90 border border-border rounded-lg p-6
                 flex flex-col items-center justify-center text-center
                 shadow-md hover:shadow-lg hover:bg-surface/70 active:scale-[0.98]
                 transition cursor-pointer"
    >
      <div
        className={`${iconSize} transition duration-200 text-[#00A2FF] group-hover:text-[#ff6b00]`}
        style={{
          backgroundColor: "currentColor",
          WebkitMaskImage: `url(${icon})`,
          maskImage: `url(${icon})`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
      <span className="text-sm font-medium text-text transition-colors duration-200 group-hover:text-[#ff6b00]">
        {label}
      </span>
    </button>
  );
}