"use server";

import { addReviewToRestaurant } from "@/src/lib/firebase/firestore.js";
import { getAuthenticatedAppForUser } from "@/src/lib/firebase/serverApp.js";
import { getFirestore } from "firebase/firestore";

// This is a Server Action
// https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions
export async function handleReviewFormSubmission(data) {
  const { firebaseServerApp, currentUser } = await getAuthenticatedAppForUser();
  if (!currentUser) {
    throw new Error("You must be signed in to add a review.");
  }
  const db = getFirestore(firebaseServerApp);

  await addReviewToRestaurant(db, data.get("restaurantId"), {
    text: data.get("text"),
    rating: Number(data.get("rating")),

    // Use the verified user from the session cookie, not the hidden
    // form field, so nobody can post a review in someone else's name.
    userId: currentUser.uid,
  });
}
