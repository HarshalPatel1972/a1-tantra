import TantraPathLandingPage from "@/components/TantraPathLandingPage";
import { getTantraPathBySlug } from "@/data/tantra-paths";

export default function YogaTantraPage() {
  return <TantraPathLandingPage path={getTantraPathBySlug("yoga-tantra")} />;
}
