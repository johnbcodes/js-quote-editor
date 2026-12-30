import { z } from 'zod';

export const createValidator = z.object({
	name: z.string().min(1, { message: 'Please enter a name' })
});

export const updateValidator = createValidator.extend({ id: z.string().ulid() });
