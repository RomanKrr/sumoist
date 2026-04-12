// import { Inngest } from "inngest";
// import { connectDB } from "./db.js";
// import { User } from "../models/user.model.js";

// export const inngest = new Inngest({ id: "sumoist" })

// const syncUser = inngest.createFunction(
//   { id: "sync-user" },
//   { event: "clerk/user.created" },
//   async ({ event }) => {
//     try {
//       console.log("EVENT:", event.data);

//       await connectDB();
//       console.log("DB connected");

//       const user = await User.create({
//         clerkId: event.data.id,
//         email: event.data.email_addresses?.[0]?.email_address,
//         name: "TEST USER",
//       });

//       console.log("USER CREATED:", user);
//     } catch (err) {
//       console.error("ERROR:", err);
//     }
//   }
// );

// const deleteUserFromDB = inngest.createFunction(
//     { id: "delete-user" },
//     { event: "clerk/user.deleted" },

//     async ({ event }) => {
//         await connectDB();

//         const { id } = event.data;
//         await User.deleteOne({ clerkId: id })
//     }
// )

// export const functions = [syncUser, deleteUserFromDB];