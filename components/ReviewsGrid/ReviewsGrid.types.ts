export type ReviewItem = {
  id: string;
  name: string;
  subtitle: string;
  avatar: string;
  text: string;
  status?: string;
  sourceUrl?: string;
  rating?: 1 | 2 | 3 | 4 | 5;
};

export type ReviewsGridProps = {
  label: string;
  emptyMessage: string;
  items: readonly ReviewItem[];
};
