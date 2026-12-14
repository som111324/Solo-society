import SavedGameReview from "@/components/demo/SavedGameReview";

export default async function SavedGamePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SavedGameReview gameId={id} />;
}
