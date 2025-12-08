import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const createNewUser = mutation({
  args: {
    email: v.string(),
    name: v.string(),
  },
  handler: async (ctx, args) => {
    // checking user existence, if true then return

    const user = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("email"), args.email))
      .collect();

    if (user?.length === 0) {
      const data = {
        email: args.email,
        name: args.name,
        credits: 10,
      };

      const result = await ctx.db.insert("users", {
        ...data,
      });

      return data;
    }
  },
});
