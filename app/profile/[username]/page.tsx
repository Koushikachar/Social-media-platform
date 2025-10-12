import { notFound } from "next/navigation";
import ProfilePageClient from "./ProfilePageClient";
import {
  getProfileByUsername,
  getUserLikedPosts,
  getUserPosts,
  isFollowing,
} from "@/app/actions/profile.action";

// Define the props interface
interface ProfilePageProps {
  params: Promise<{ username: string }>;
}

// Generate metadata using Promise
export async function generateMetadata({ params }: ProfilePageProps) {
  // Await the params Promise
  const { username } = await params;

  // Fetch user data
  const user = await getProfileByUsername(username);

  if (!user)
    return {
      title: "User Not Found",
      description: "The requested user profile could not be found.",
    };

  return {
    title: `${user.name ?? user.username}`,
    description: user.bio || `Check out ${user.username}'s profile.`,
    openGraph: {
      title: `${user.name ?? user.username}`,
      description: user.bio || `Check out ${user.username}'s profile.`,
    },
  };
}

// Main page component using Promise
async function ProfilePageServer({ params }: ProfilePageProps) {
  // Await the params Promise
  const { username } = await params;

  // Fetch user data
  const user = await getProfileByUsername(username);

  // Handle not found case
  if (!user) notFound();

  // Fetch all data in parallel using Promise.all
  const [posts, likedPosts, isCurrentUserFollowing] = await Promise.all([
    getUserPosts(user.id),
    getUserLikedPosts(user.id),
    isFollowing(user.id),
  ]);

  return (
    <ProfilePageClient
      user={user}
      posts={posts}
      likedPosts={likedPosts}
      isFollowing={isCurrentUserFollowing}
    />
  );
}

export default ProfilePageServer;
