// Who is using Kudos right now. You don't need to change this file.
//
// `await getMe()` gives the member who is signed in, as { id, handle }.
// Kudos has no passwords: everyone is the member called "you", id 7.
import "server-only";

export type Me = { id: number; handle: string };

export async function getMe(): Promise<Me> {
  return { id: 7, handle: "you" };
}
