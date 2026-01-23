import { z } from "zod";

export const generateFormSchema = z.object({
	prompt: z.string().min(1, { message: "Write something" }),
});
export type GenerateFormValues = z.infer<typeof generateFormSchema>;
