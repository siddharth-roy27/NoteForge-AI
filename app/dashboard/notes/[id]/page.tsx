import NoteClient from "./NoteClient";

export const dynamic = 'force-dynamic';

export default function NotePage({ params }: any) {
  return <NoteClient id={params.id} />;
}
