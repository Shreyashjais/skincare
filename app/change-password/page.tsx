import UpdatePasswordForm from "@/components/auth/PasswordForm";
import Breadcrumbs from "@/components/general/breadCrumb";
import ShopBanner from "@/components/shop/shopBanner";

export default function ChangePasswordPage() {
  return (
    <>
      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Change Password" }]}
          />
        }
        title="Change Password"
        description="Update your password to keep your account secure."
      >
        {null}
      </ShopBanner>

      <div className="px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto w-full max-w-md border border-outline-variant bg-white p-4 sm:p-6">
          <UpdatePasswordForm />
        </div>
      </div>
    </>
  );
}
