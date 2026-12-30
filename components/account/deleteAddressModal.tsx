
"use client";

import { Modal } from "antd";
import { Trash2, X } from "lucide-react";
import type { IAddress } from "@/components/checkout/addressCard";

interface DeleteAddressModalProps {
  address: IAddress;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteAddressModal({
  address,
  onClose,
  onConfirm,
}: DeleteAddressModalProps) {
  return (
    <Modal
      open
      onCancel={onClose}
      footer={null}
      centered
      width={400}
      closable={false}
      destroyOnHidden
      styles={{
        body: {
          padding: 0,
          background: "#FFF9F2",
        },
        container: {
          padding: 0,
          borderRadius: 0,
          overflow: "hidden",
          background: "#FFF9F2",
        },
      }}
    >
      <div className="relative p-6 sm:p-8">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 grid size-8 place-items-center text-secondary transition-colors hover:bg-[#f1eae1] hover:text-text"
        >
          <X size={17} strokeWidth={1.5} />
        </button>

        {/* Header */}
        <div className="pb-3">
        

          <h2 className="mt-3 font-display text-2xl font-normal text-text">
            Remove address
          </h2>

       
        </div>

        {/* Address Preview */}
        <div className="my-5 border border-outline-variant bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
              {address.type} Address
            </span>

            
          </div>

          <p className="mt-3 text-sm font-semibold text-text">
            {address.name}
          </p>

          <p className="mt-1 text-xs leading-5 text-secondary">
            {address.addressLine}, {address.city}, {address.state} -{" "}
            {address.pincode}
          </p>

          <p className="mt-2 text-xs text-secondary">{address.phone}</p>
        </div>

       

        {/* Actions */}
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border border-outline-variant bg-transparent px-4 py-3 text-[11px] font-semibold text-text transition-colors hover:bg-white"
          >
            Keep Address
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex flex-1 items-center justify-center gap-2 bg-primary px-4 py-3 text-[11px] font-semibold text-white transition-colors hover:bg-primary-container"
          >
            <Trash2 size={13} strokeWidth={1.7} />
            Remove Address
          </button>
        </div>
      </div>
    </Modal>
  );
}
