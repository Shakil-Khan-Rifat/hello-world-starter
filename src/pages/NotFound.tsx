import { Link } from "react-router-dom";
import { Diamond } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-charcoal px-6 text-center text-off-white">
      <Diamond className="h-8 w-8 text-gold" strokeWidth={1} />
      <h1 className="mt-8 font-display text-5xl">404</h1>
      <p className="mt-4 max-w-md text-sm text-off-white/60">
        This page could not be found. It may have been moved or the listing is no longer available.
      </p>
      <Link to="/" className="mt-10">
        <MagneticButton variant="gold">Back to Home</MagneticButton>
      </Link>
    </div>
  );
};

export default NotFound;
