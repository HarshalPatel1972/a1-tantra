import TantraPathLandingPage from "@/components/TantraPathLandingPage";
import { getTantraPathBySlug } from "@/data/tantra-paths";

export default function AnuttarayogaTantraPage() {
  return (
    <TantraPathLandingPage path={getTantraPathBySlug("anuttarayoga-tantra")} />
  );
}
