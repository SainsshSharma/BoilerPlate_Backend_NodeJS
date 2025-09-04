import {z} from "zod";

export const eventSchema=z.object({
    event:z.string().min(3).max(10)
})