export type JournalMood = "Clear" | "Tender" | "Activated" | "Hopeful" | "Confused" | "Grateful" | "Heavy";

export type JournalRelationshipContext =
  | "Romantic partnership"
  | "Family"
  | "Friendship"
  | "Work"
  | "Self-reflection"
  | "Other";

export interface JournalEntry {
  id: string;
  createdAt: string;
  updatedAt: string;
  title?: string;
  body: string;
  relatedHorizonIds: number[];
  relatedPracticeSlug?: string;
  mood?: JournalMood;
  relationshipContext?: JournalRelationshipContext;
  tags?: string[];
}
