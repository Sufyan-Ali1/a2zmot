export function PhoneText({ text }: { text: string }) {
  const parts = text.split(/((?:0|\+44)(?:[\s().-]*\d){10})/g);

  return parts.map((part, index) => index % 2 === 1 ? (
    <a key={index} href={`tel:${part.replace(/[^\d+]/g, "")}`}>{part}</a>
  ) : part);
}
