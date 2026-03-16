import PublicIndexView from "./index.view";
import { usePublicIndexController } from "./index.controller";

export default function PublicIndex() {
  const c = usePublicIndexController();
  return <PublicIndexView {...c} />;
}
