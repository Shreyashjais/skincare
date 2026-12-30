
import type { Metadata } from "next";
import Breadcrumbs from "@/components/general/breadCrumb";
import ShopBanner from "@/components/shop/shopBanner";
import EditProfileForm from "@/components/account/editProfileForm";

export const metadata: Metadata = {
  title: "Edit Profile | Skincare",
};

const USER = {
  name: "Alex Johnson",
  email: "alex@example.com",
  phone: "9876543210",
};

export default function EditProfilePage() {
  return (
    <>
      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Edit Profile" },
            ]}
          />
        }
        title="Edit Profile"
        description="Manage your personal information and account details."
      />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <EditProfileForm initialValues={USER} />
      </main>
    </>
  );
}
