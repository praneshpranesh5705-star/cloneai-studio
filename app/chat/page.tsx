import { redirect } from "next/navigation";

// Chat currently lives inside each saved agent. Keep this route as a friendly
// entry point until the standalone multi-model chat workspace is implemented.
export default function ChatPage() {
  redirect("/agents");
}
