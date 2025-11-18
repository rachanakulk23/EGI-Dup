import { defineField, defineType } from "sanity";

export default defineType({
  name: "blogPost",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tag",
      type: "string",
      title: "Tag",
      description: "Short label that appears on the card (e.g., Research, Playbooks).",
    }),
    defineField({
      name: "slug",
      type: "slug",
      title: "Slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "excerpt",
      type: "text",
      rows: 3,
      title: "Excerpt",
    }),
    defineField({
      name: "coverImage",
      type: "image",
      title: "Cover Image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alt text",
        }),
      ],
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      title: "Published at",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "readingTime",
      type: "string",
      title: "Reading time label",
    }),
    defineField({
      name: "content",
      type: "array",
      title: "Body",
      of: [{ type: "block" }],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "readingTime",
      media: "coverImage",
    },
  },
});
