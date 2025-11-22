export type ItemType = 'text' | 'pdf' | 'image';
export type ItemSource = 'pasted' | 'uploaded' | 'imported' | 'note';
export type ArtifactKind = 'summary' | 'rewrite' | 'emailDraft' | 'tasks' | 'pdf';

export interface Artifact {
  id: string;
  kind: ArtifactKind;
  label: string;
  content: string;
}

export interface Item {
  id: string;
  title: string;
  type: ItemType;
  source: ItemSource;
  content: string;
  rawPayload?: any;
  starred: boolean;
  createdAt: string;
  updatedAt: string;
  artifacts?: Artifact[];
}
