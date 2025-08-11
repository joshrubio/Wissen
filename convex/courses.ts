import { v } from "convex/values";
import { query } from "./_generated/server";

// This file contains queries related to courses in the Wissen app.
export const getCourses = query({

    args: {},
    handler: async (ctx) => {
        const courses = await ctx.db.query("courses").collect();
        return courses;
    }
})

export const getCourseById = query({
    args: { courseId: v.id("courses") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.courseId);
    }
})