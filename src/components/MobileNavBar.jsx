import { ChevronLeft } from "lucide-react";

const MobileNavBar = ({ title, onBack }) => (
  <div className="mobile-nav-bar">
    <button type="button" className="mobile-nav-back" onClick={onBack} aria-label="Back">
      <ChevronLeft size={20} />
      Back
    </button>
    <h2>{title}</h2>
    <div className="mobile-nav-spacer" />
  </div>
);

export default MobileNavBar;
