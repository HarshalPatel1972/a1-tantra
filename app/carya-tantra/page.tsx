import TantraPathLandingPage from "@/components/TantraPathLandingPage";
import { getTantraPathBySlug } from "@/data/tantra-paths";

export default function CaryaTantraPage() {
  return <TantraPathLandingPage path={getTantraPathBySlug("carya-tantra")} />;
}
