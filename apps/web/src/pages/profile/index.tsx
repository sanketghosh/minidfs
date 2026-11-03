// Local Modules
import { useSessionStore } from "@/hooks/use-session-store";

// Components
import { AccountInfoCard } from "@/pages/profile/components/account-info-card";
import { DeleteAccountForm } from "@/pages/profile/components/delete-account-form";
import { ChangePasswordForm } from "@/pages/profile/components/change-password-form";
import { UpdateUserDataForm } from "@/pages/profile/components/update-user-data-form";

export default function Profile() {
  // const { user_data } = useSessionStore();
  const { user_data } = useSessionStore();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <UpdateUserDataForm
          initialValues={{
            name: user_data?.name,
            image: user_data?.image,
            email: user_data?.email,
          }}
        />
        <AccountInfoCard user={user_data} />
        <ChangePasswordForm />
        <DeleteAccountForm />
      </div>
    </div>
  );
}
