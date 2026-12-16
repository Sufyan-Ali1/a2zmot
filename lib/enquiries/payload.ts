// Leave room for the business details within the endpoint's 5000-character limit.
export const FLEET_MESSAGE_MAX_LENGTH = 4500;

export function buildContactPayload(data: FormData, form: "contact" | "fleet") {
  const text = (name: string) => String(data.get(name) ?? "").trim();
  let message = text("message");
  if (form === "fleet") {
    const selected = (name: string) => data.getAll(name).map(String).join(", ") || "Not specified";
    message = [
      "Fleet services enquiry",
      `Business name: ${text("businessName")}`,
      `Vehicle types: ${selected("vehicleTypes")}`,
      `Services required: ${selected("services")}`,
      ...(message ? ["", "Message / Fleet Requirements:", message] : []),
    ].join("\n");
  }
  return {
    fullName: text("fullName"), phone: text("phone"), email: text("email"),
    postcode: text("postcode"), registration: text("registration"),
    appointmentDate: text("appointmentDate"), message,
  };
}
