import { FaLocationDot } from "react-icons/fa6";
import { MdKeyboardArrowDown } from "react-icons/md";
import { useLocation } from "./useLocation";

export default function LocationPill() {
  const { state, detectLocation } = useLocation();

  const label = (() => {
    switch (state.status) {
      case "idle":
        return "Detect location";
      case "loading":
        return "Detecting...";
      case "success":
        return state.city;
      case "denied":
        return "Enter location";
      case "error":
        return "Location unavailable";
      default:
        return "Detect location";
    }
  })();

  return (
    <div
      onClick={detectLocation}
      className=" flex items-center gap-2 bg-[#F1F5F9] px-4 py-2 rounded-full text-sm cursor-pointer hover:bg-[#e8edf3] transition"
    >
      <FaLocationDot className="text-[#0051ad]" />
      <span className="text-gray-800">{label}</span>
      <MdKeyboardArrowDown className="text-gray-600" />
    </div>
  );
}
