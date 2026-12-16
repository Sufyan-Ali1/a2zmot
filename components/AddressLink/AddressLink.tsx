import { Fragment, type ReactNode } from "react";
import { PhoneText } from "@/components/PhoneText/PhoneText";
import { businessAddress, businessMapsUrl } from "@/data/business";

export function AddressLink({ children = businessAddress, className }: { children?: ReactNode; className?: string }) {
  return <a href={businessMapsUrl} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

export function LinkedAddressText({ text }: { text: string }) {
  return text.split(businessAddress).map((part, index) => (
    <Fragment key={index}>{index > 0 && <AddressLink />}<PhoneText text={part} /></Fragment>
  ));
}
