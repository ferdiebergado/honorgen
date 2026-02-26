import z from 'zod';

export const venueSchema = z.object({
  id: z.number(),
  name: z.string(),
});

export type Venue = z.infer<typeof venueSchema>;

export const createVenueSchema = venueSchema.omit({ id: true });

export const positionSchema = z.object({
  id: z.number(),
  name: z.string(),
});

export type Position = z.infer<typeof positionSchema>;

export const focalSchema = z.object({
  id: z.number(),
  name: z.string(),
  position: positionSchema,
});

export type Focal = z.infer<typeof focalSchema>;

export const ActivitySchema = z.object({
  id: z.number(),
  title: z.string(),
  startDate: z.date(),
  endDate: z.date(),
  venue: venueSchema,
  code: z.string(),
  focal: focalSchema,
});
