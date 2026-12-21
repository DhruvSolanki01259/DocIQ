import ProfileSettings from "@/components/settings/ProfileSettings";
import AccountSettings from "@/components/settings/AccountSettings";

const Settings = () => {
  return (
    <div className="min-h-full bg-[#f8fafc] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-147.5 space-y-5">
        <ProfileSettings />
        <AccountSettings />
      </div>
    </div>
  );
};

export default Settings;
