import Breadcrumbs from "@/components/general/breadCrumb";
import ShopBanner from "@/components/shop/shopBanner";
import AccountDetails from "@/components/account/accountDetails";
import AddressList from "@/components/account/addressList";
import type { IAddress } from "@/components/checkout/addressCard";

const USER = {
  name: "Alex Johnson",
  email: "alex@example.com",
  phone: "+91 98765 43210",
};

const ADDRESSES: IAddress[] = [
  {
    id: "address_001",
    name: "Alex Johnson",
    phone: "+91 98765 43210",
    type: "Home",
    addressLine: "Flat 302, Green Residency, Sector 56",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201301",
  },
  {
    id: "address_002",
    name: "Alex Johnson",
    phone: "+91 98765 43210",
    type: "Work",
    addressLine: "Office 402, Business Tower, Sector 62",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201309",
  },
];

export default function AccountPage() {
  return (
    <>
      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "My Account" }]}
          />
        }
        title="My Account"
        description="Manage your details and delivery addresses."
      />

      <div className="mx-auto max-w-3xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
        <AccountDetails user={USER} />
        <AddressList initialAddresses={ADDRESSES} />
      </div>
    </>
  );
}