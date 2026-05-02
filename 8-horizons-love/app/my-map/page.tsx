import { horizons } from "@/data/horizons";
import { MyMapResults } from "@/components/my-map/my-map-results";

export default function MyMapPage() {
  return <MyMapResults horizons={horizons} />;
}
