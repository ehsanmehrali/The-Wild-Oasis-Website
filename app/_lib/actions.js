"use server";
import { revalidatePath } from "next/cache.js";
import { auth, signIn, signOut } from "./auth.js";
import { supabase } from "./supabase.js";
import { getBookings } from "./data-service.js";
import { redirect } from "next/navigation.js";

export async function updateGuest(formData) {
  const session = await auth();
  if (!session)
    throw new Error("You must be signed in to update your profile.");

  const nationalID = formData.get("nationalID");
  const [nationality, countryFlag] = formData.get("nationality").split("%");
  if (!/^[a-zA-Z0-9]{6,12}$/.test(nationalID)) {
    throw new Error(
      "Please enter a valid National ID (6-12 alphanumeric characters).",
    );
  }
  const updatedData = { nationality, countryFlag, nationalID };

  const { data, error } = await supabase
    .from("guests")
    .update(updatedData)
    .eq("id", session.user.guestId);

  if (error) throw new Error("Guest could not be updated");

  revalidatePath("/account/profile");
}

export async function createBooking(bookingData, formData) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const newBooking = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations").slice(0, 1000),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: "unconfirmed",
  };

  const { error } = await supabase.from("bookings").insert([newBooking]);

  if (error) throw new Error("Booking could not be created");

  revalidatePath(`/cabins/${bookingData.cabinId}`);

  redirect("/cabins/thankyou");
}

export async function updateBooking(formData) {
  const bookingId = Number(formData.get("reservationId"));
  // 1. Authentication check
  const session = await auth();
  if (!session)
    throw new Error("You must be signed in to update your profile.");

  // 2. Authorization check
  const guestBookings = await getBookings(session.user.guestId);
  const guestBookingIds = guestBookings.map((booking) => booking.id);
  if (!guestBookingIds.includes(bookingId))
    throw new Error("You can only update your own reservations.");

  // 3. Creating the updated fields object
  const updatedFields = {
    observations: formData.get("observations").slice(0, 1000),
    numGuests: formData.get("numGuests"),
  };

  // 4. Updating the booking in the database
  const { data, error } = await supabase
    .from("bookings")
    .update(updatedFields)
    .eq("id", bookingId);

  // 5. Error handling
  if (error) {
    throw new Error("Booking could not be updated");
  }

  // 6. Revalidation
  revalidatePath("/account/reservations");
  revalidatePath(`/account/reservations/edit/${bookingId}`);

  // 7. Redirecting the user
  redirect("/account/reservations");
}

export async function deleteBooking(bookingId) {
  // await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate delay
  // throw new Error("Simulated error for testing purposes.");

  const session = await auth();
  if (!session)
    throw new Error("You must be signed in to update your profile.");

  const guestBookings = await getBookings(session.user.guestId);
  const guestBookingIds = guestBookings.map((booking) => booking.id);
  if (!guestBookingIds.includes(bookingId))
    throw new Error("You can only delete your own bookings.");

  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error) throw new Error("Booking could not be deleted");

  revalidatePath("/account/reservations");
}

export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
