import { ChatLayout } from "@/components/chat/chat-layout";
import {promises as fs} from 'fs';
import path from 'path';

export default async function Home() {
  // Check if the logo files exist. This is a workaround to make sure
  // the dev server picks them up.
  try {
    const logoDir = path.join(process.cwd(), 'src', 'logo');
    await fs.readdir(logoDir);
  } catch (e) {
    //
  }

  return (
    <main className="flex h-screen flex-col items-center justify-center">
      <ChatLayout />
    </main>
  );
}
