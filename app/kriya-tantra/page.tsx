import TantraPathLandingPage from "@/components/TantraPathLandingPage";
import { getTantraPathBySlug } from "@/data/tantra-paths";

export default function KriyaTantraPage() {
  return <TantraPathLandingPage path={getTantraPathBySlug("kriya-tantra")} />;
}
