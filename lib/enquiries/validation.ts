export const vehicleTypes = ["Cars", "Vans", "Commercial Vehicles", "Mixed Fleet"];
export const fleetServices = ["MOT Testing", "Servicing", "Repairs", "Diagnostics", "Tyres & Wheel Balancing", "Other"];
export type Enquiry = {
  type: "contact";
  fullName: string;
  phone: string;
  email: string;
  message: string;
  details: Record<string, string | string[] | null>;
};

export function validateEnquiry(input: unknown): { enquiry: Enquiry; errors?: never } | { errors: Record<string, string>; enquiry?: never } {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { errors: { form: "Send a JSON object." } };
  const values = input as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const text = (name: string, max: number, required = true) => {
    const value = values[name];
    if ((value === undefined || value === "") && !required) return "";
    if (typeof value !== "string" || value.trim().length > max || (required && !value.trim()) || value.includes("\0")) {
      errors[name] = `Enter a valid ${name.replace(/([A-Z])/g, " $1").toLowerCase()} (maximum ${max} characters).`;
      return "";
    }
    return value.trim();
  };
  const fullName = text("fullName", 150);
  const phone = text("phone", 40);
  const email = text("email", 254).toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
  const message = text("message", 5000, false);
  const details: Enquiry["details"] = {
    postcode: text("postcode", 12, false).toUpperCase(),
    // Fleet forms do not ask for an individual vehicle's registration.
    registration: text("registration", 15, false).toUpperCase(),
  };
  const date = text("appointmentDate", 10);
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const part = (name: string) => parts.find((value) => value.type === name)?.value;
  const today = `${part("year")}-${part("month")}-${part("day")}`;
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(`${date}T12:00:00Z`)) || new Date(`${date}T12:00:00Z`).toISOString().slice(0, 10) !== date || date < today) errors.appointmentDate = "Choose today or a future date.";
  details.appointmentDate = date;
  const time = text("appointmentTime", 5);
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) errors.appointmentTime = "Choose a valid time in HH:mm format (UK local time).";
  details.appointmentTime = time;
  const allowed = ["fullName", "phone", "email", "message", "postcode", "registration", "appointmentDate", "appointmentTime"];
  if (Object.keys(values).some((name) => !allowed.includes(name))) errors.form = "The request contains unsupported fields.";
  return Object.keys(errors).length ? { errors } : { enquiry: { type: "contact", fullName, phone, email, message, details } };
}
