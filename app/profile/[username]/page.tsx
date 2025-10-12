import Image from "next/image";
import { Metadata } from "next";

// Define the route params type
interface PageProps {
  params: {
    username: string;
  };
  searchParams?: Record<string, string | string[] | undefined>;
}

// Simulate fetching user data
async function getUserData(username: string) {
  // In a real app, replace with DB/API call
  return {
    name: username,
    bio: "This is a sample user bio.",
    avatar: "/avatar.png", // Image in public folder
  };
}

// Optional: generate metadata dynamically
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const user = await getUserData(params.username);
  return {
    title: `${user.name} | My Social App`,
    description: user.bio,
  };
}

// Optional: generate static paths for SSG
export async function generateStaticParams() {
  // Normally fetched from DB
  const usernames = ["alice", "bob", "charlie"];
  return usernames.map((username) => ({ username }));
}

// Default export: page component
export default async function ProfilePage({ params }: PageProps) {
  const user = await getUserData(params.username);

  return (
    <main className="p-6 max-w-xl mx-auto">
      <div className="flex flex-col items-center">
        <Image
          src={user.avatar}
          alt={`${user.name}'s avatar`}
          width={120}
          height={120}
          className="rounded-full"
        />
        <h1 className="mt-4 text-2xl font-bold">{user.name}</h1>
        <p className="mt-2 text-gray-600">{user.bio}</p>
      </div>
    </main>
  );
}
