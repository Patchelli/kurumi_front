import { ProfileView } from "./Profile.view";
import { useProfileController } from "./Profile.controller";

export const Profile = () => {
   const props = useProfileController();
   return <ProfileView {...props} />;
};
