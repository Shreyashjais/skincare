"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import type { IAddress } from "@/components/checkout/addressCard";
import EditAddressModal from "./editAddressModal";
import DeleteAddressModal from "./deleteAddressModal";


const iconButton =
  "grid size-9 cursor-pointer place-items-center text-secondary transition-colors hover:bg-surface-container hover:text-primary";

export default function AddressList({
  initialAddresses,
}: {
  initialAddresses: IAddress[];
}) {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [editing, setEditing] = useState<IAddress | null>(null);
  const [deleting, setDeleting] = useState<IAddress | null>(null);

  return (
    <section>
      <h2 className="font-display text-xl text-text">Saved Addresses</h2>

      {addresses.length === 0 && (
        <p className="mt-4 text-sm text-secondary">No saved addresses yet.</p>
      )}

      <ul className="mt-4 space-y-3">
        {addresses.map((address) => (
          <li
            key={address.id}
            className="flex items-start gap-3 border border-outline-variant bg-white p-4"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                {address.type}
              </p>
              <p className="mt-1 text-sm font-bold text-text">{address.name}</p>
              <p className="mt-1 text-xs leading-5 text-secondary">
                {address.addressLine}, {address.city}, {address.state} -{" "}
                {address.pincode}
              </p>
              <p className="text-xs leading-5 text-secondary">{address.phone}</p>
            </div>

            <div className="flex shrink-0">
              <button
                type="button"
                onClick={() => setEditing(address)}
                aria-label={`Edit ${address.type} address`}
                className={iconButton}
              >
                <Pencil size={16} />
              </button>
              <button
                type="button"
                onClick={() => setDeleting(address)}
                aria-label={`Delete ${address.type} address`}
                className={iconButton}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {editing && (
        <EditAddressModal
          address={editing}
          onClose={() => setEditing(null)}
          onSave={(updated) => {
            setAddresses((list) =>
              list.map((item) => (item.id === updated.id ? updated : item)),
            );
            setEditing(null);
          }}
        />
      )}

      {deleting && (
        <DeleteAddressModal
          address={deleting}
          onClose={() => setDeleting(null)}
          onConfirm={() => {
            setAddresses((list) =>
              list.filter((item) => item.id !== deleting.id),
            );
            setDeleting(null);
          }}
        />
      )}
    </section>
  );
}