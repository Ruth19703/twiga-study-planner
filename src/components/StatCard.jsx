
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function StatCard({ title, value, description, icon, color }) {
  const colors = {
    green: "bg-[#E5EFE5] text-[#245B45]",
    beige: "bg-[#F3EBDD] text-[#8B6246]",
    orange: "bg-[#F9E9D9] text-[#B56F35]",
    sage: "bg-[#E8EDE1] text-[#637C56]",
  };

  return (
    <div className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#8B806E]">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-[#173F32]">
            {value}
          </h3>

          <p className="mt-2 text-xs text-[#8B806E]">
            {description}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
            colors[color] || colors.green
          }`}
        >
          <FontAwesomeIcon icon={icon} size="lg" />
        </div>
      </div>
    </div>
  );
}

export default StatCard;
