import type { ReviewItem } from "@/components/ReviewsGrid/ReviewsGrid.types";

export const googleReviewsUrl = "https://www.google.com/search?q=a2zmot#lrd=0x47d8858927a5409f:0x18bdda95fa6b30cd,1,,,,";

// Customer review text supplied by the business. Individual star ratings and
// exact publication dates were not included, so neither is inferred here.
const suppliedReviews = [
  {
    id: "jon-dff", name: "Jon DFF",
    text: "Initially I called after my clutch went and I was recommended to see them. I had my car towed to them! And they were incredible, fixed it within two days. Reasonable price! And ever since then - I’ve had all my services / mots and never had an issue.\nLovely people!",
  },
  {
    id: "khan-miraman", name: "Khan Miraman",
    text: "I am a doctor in a local hospital and need my car in good and reliable condition for my routine and emergency work. I am using this garage for more than 10 years for my car service and repair work and have found it reliable and the service done on time. The owner is very polite and friendly. I strongly recommend his services.",
  },
  {
    id: "charlie-hammond", name: "Charlie Hammond",
    text: "I have been taking our cars to Asif and team for about 7 years. They are always very accommodating and give excellent customer service. Whenever we’ve needed repairs or replacements, I have always found their charging fair and good value, with work done to a high standard. Would highly recommend.",
  },
  {
    id: "laurabarilari", name: "laurabarilari",
    text: "I used this garage twice in an emergency situation. Once for an MOT and second time because the lock of my bonete was broken. While other places were fully booked, this garage accepted me running behind the clock. Super fast and also very professionals. I would keep using this garage and also recommend them!",
  },
  {
    id: "ham-a", name: "Ham A",
    text: "Very nice people - 1st time I used them for an urgent situation and they squeezed me in and got the job done with some sound advice on how to avoid similar issues. Great attitude and professionalism. This is how a car garage should work.",
  },
  {
    id: "andrew-graham", name: "Andrew Graham",
    text: "Honest service and always make an effort to get the job done at the best possible price. I use them for all my services , MOTs and repairs.\nVery friendly and very knowledgeable. Absolutely the best garage in town. I constantly recommend them to friends and family.",
  },
  {
    id: "szymon-kondratowicz", name: "Szymon LAIKK Kondratowicz",
    text: "Great mechanic — professional, honest, and very knowledgeable. The work was done quickly and to a high standard, and everything was clearly explained before any repairs were made. Fair pricing and excellent customer service. I would definitely recommend and will be coming back in the future.",
  },
  {
    id: "daniela-faissal", name: "Daniela Faissal",
    text: "I’ve been using this garage for a while now and their service is consistently excellent. They’re honest, efficient and always get the job done properly without any unnecessary extras. It’s rare to find a place that works this well and keeps the communication clear. I always recommend them.",
  },
  {
    id: "joanna-hughes", name: "Joanna.T. Hughes",
    text: "Someone recommended Asif and his business to me, and I know why they did. I find them honest, fair and very well priced. I can see he also really cares about his family and his community which are important to me. He's extremely reliable and trustworthy, exactly what you need when you entrust your car to someone.",
  },
  {
    id: "sid-khan", name: "Sid Khan",
    text: "I've been driving all the way from London to get my car fixed by them for years. I've tried other mechanics closer to home, but these guys are honest and super reliable. I'm totally happy with their service and prices.",
  },
  {
    id: "ewelina-siwa", name: "Ewelina Siwa",
    text: "We’ve been using this garage for over 5 years for servicing, MOTs and repairs.\nAlways reliable, honest and professional, with fair prices and great communication. We fully trust their work and highly recommend them",
  },
  {
    id: "hadley-wilson", name: "hadley wilson",
    text: "My family and I have used these guys for many years. Asif is an honest, knowledgeable mechanic who always takes great care of our vehicles. Excellent service and fair pricing, highly recommended.",
  },
  {
    id: "sharma-patel", name: "Sharma Patel",
    text: "Great service at A2Z MOT Centre. The staff were professional and helpful, and the MOT was completed on time as promised. Everything was straightforward with clear communication throughout. Reliable, efficient, and trustworthy service , I would definitely recommend and use them again.",
  },
  {
    id: "wendy-sharman", name: "Wendy Sharman",
    text: "Honest, reliable and great service. Fixed our Ford Ranger air-conditioning and replaced brakes pads and fluid on our mini clubman. Would highly recommend.",
  },
  {
    id: "ian-godfrey", name: "Ian Godfrey",
    text: "My Mercedes broke down at Birchanger services. They put me in touch with a recovery guy who bicked up the car and a2z fixed it within an hour.\nIf I lived in the area I would use all the time\nThanks",
  },
  {
    id: "jamie-russon", name: "Jamie Russon",
    text: "Amazing service from Shak. Booked in short notice, great communication, even returned our vehicle home for us as we live within their radius. Great job 👏🏻",
  },
  {
    id: "bemorephotos", name: "Bemorephotos",
    text: "I've been getting my cars worked on by Asif for years. They are honest, hard-working, fast and affordable. If your worried about who works on your car bring it here. Best mechanics in Bishops Stortford. 10/10.",
  },
  {
    id: "francesco-giachini", name: "Francesco Giachini",
    text: "Very nice and professional. I realized my MOT was expired and they accepted me on the same day, understanding my urgency. Thx guys.",
  },
  {
    id: "muhammad-aoun-haider", name: "Muhammad Aoun Haider",
    text: "Excellent service from start to finish. The mechanics were knowledgeable and friendly, and the work was done to a high standard. My car is running perfectly now. Very trustworthy garage — I will be coming back again.",
  },
  {
    id: "saim-choudhary", name: "Saim Choudhary",
    text: "I’ve had a couple of services done here and I am extremely satisfied. Whenever I faced any car issue they guided me properly and honestly The service is excellent and the entire staff is very friendly.\nHighly recommended.",
  },
] as const;

export const customerReviews: readonly ReviewItem[] = suppliedReviews.map(review => ({
  ...review,
  avatar: review.name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase(),
  subtitle: "Google review",
  sourceUrl: googleReviewsUrl,
}));

type ReviewId = (typeof suppliedReviews)[number]["id"];

function selectReviews(ids: readonly ReviewId[]) {
  return ids.map(id => customerReviews.find(review => review.id === id)!);
}

export const featuredReviews = {
  home: selectReviews(["jon-dff", "charlie-hammond", "andrew-graham", "ham-a", "daniela-faissal", "szymon-kondratowicz"]),
  about: selectReviews(["khan-miraman", "joanna-hughes", "sid-khan", "ewelina-siwa", "hadley-wilson", "muhammad-aoun-haider"]),
  services: selectReviews(["wendy-sharman", "ian-godfrey", "bemorephotos", "jon-dff", "charlie-hammond", "szymon-kondratowicz"]),
  mot: selectReviews(["laurabarilari", "jamie-russon", "francesco-giachini", "sharma-patel", "saim-choudhary", "andrew-graham"]),
};
