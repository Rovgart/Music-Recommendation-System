import { configSchema } from "@/schemas/config";

const _env = configSchema.safeParse(process.env);

if (!_env.success) {
	throw new Error("Missing ENV vars", _env.error);
}
export const env = _env.data;
