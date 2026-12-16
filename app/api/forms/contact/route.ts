import { receiveEnquiry } from "@/lib/enquiries/receive";

export async function POST(request: Request) {
  return receiveEnquiry(request, "website");
}
