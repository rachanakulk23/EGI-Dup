import { defineField, defineType, defineArrayMember } from "sanity";

const imageField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        type: "string",
        title: "Alt text",
      }),
    ],
  });

const linkField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "object",
    fields: [
      defineField({ name: "label", type: "string", title: "Label" }),
      defineField({ name: "href", type: "string", title: "URL" }),
    ],
  });

export default defineType({
  name: "marketingContent",
  title: "Marketing Content",
  type: "document",
  fields: [
    imageField("logo", "Logo"),
    defineField({
      name: "navLinks",
      title: "Navigation Links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", title: "Label" }),
            defineField({ name: "href", type: "string", title: "Href" }),
          ],
        }),
      ],
    }),
    linkField("primaryCta", "Primary CTA"),
    linkField("secondaryCta", "Secondary CTA"),
    defineField({
      name: "footer",
      title: "Footer Content",
      type: "object",
      fields: [
        defineField({
          name: "solutions",
          title: "Solutions links",
          type: "array",
          of: [{ type: "string" }],
        }),
        defineField({
          name: "company",
          title: "Company links",
          type: "array",
          of: [{ type: "string" }],
        }),
        defineField({
          name: "newsletterText",
          type: "text",
          rows: 2,
          title: "Newsletter text",
        }),
      ],
    }),
    defineField({
      name: "services",
      title: "Service cards",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "description",
              type: "text",
              title: "Description",
            }),
            imageField("image", "Image"),
          ],
        }),
      ],
    }),
    defineField({
      name: "platformHighlights",
      title: "Platform highlights",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "description",
              type: "text",
              title: "Description",
            }),
            defineField({
              name: "iconKey",
              type: "string",
              title: "Icon key",
              options: {
                list: [
                  "radar",
                  "chartLine",
                  "users",
                  "messagesSquare",
                  "sparkles",
                  "layers",
                  "barChart3",
                  "brainCircuit",
                  "activity",
                  "pieChart",
                  "trendingUp",
                  "megaphone",
                  "palette",
                ],
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "differentiators",
      title: "Differentiators",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "description",
              type: "text",
              title: "Description",
            }),
            defineField({
              name: "iconKey",
              type: "string",
              title: "Icon key",
              options: {
                list: [
                  "radar",
                  "chartLine",
                  "users",
                  "messagesSquare",
                  "sparkles",
                  "layers",
                  "barChart3",
                  "brainCircuit",
                  "activity",
                  "pieChart",
                  "trendingUp",
                  "megaphone",
                  "palette",
                ],
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "insightCards",
      title: "Insight cards",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            imageField("image", "Image"),
          ],
        }),
      ],
    }),
    defineField({
      name: "home",
      title: "Home Page",
      type: "object",
      fields: [
        defineField({
          name: "hero",
          type: "object",
          fields: [
            defineField({ name: "badge", type: "string", title: "Badge" }),
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "description",
              type: "text",
              title: "Description",
            }),
            linkField("primaryCta", "Primary CTA"),
            linkField("secondaryCta", "Secondary CTA"),
            defineField({
              name: "backgroundVideo",
              type: "string",
              title: "Background video (path or URL)",
            }),
          ],
        }),
        defineField({
          name: "metrics",
          title: "Key metrics",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({ name: "value", type: "string", title: "Value" }),
                defineField({ name: "label", type: "string", title: "Label" }),
              ],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "about",
      title: "About Page",
      type: "object",
      fields: [
        defineField({ name: "heroTitle", type: "string", title: "Hero title" }),
        defineField({
          name: "heroVideo",
          type: "string",
          title: "Hero video (path or URL)",
        }),
        defineField({
          name: "overlayTitle",
          type: "string",
          title: "Overlay title",
        }),
        defineField({
          name: "teamSectionTitle",
          type: "string",
          title: "Team section title",
        }),
        defineField({
          name: "teamMembers",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({ name: "name", type: "string", title: "Name" }),
                defineField({ name: "title", type: "string", title: "Title" }),
                imageField("image", "Image"),
                linkField("cta", "Profile link"),
              ],
            }),
          ],
        }),
        defineField({ name: "aboutTitle", type: "string", title: "About title" }),
        defineField({
          name: "aboutSubtitle",
          type: "text",
          title: "About subtitle",
        }),
        defineField({
          name: "aboutBody",
          type: "text",
          title: "About description",
        }),
        defineField({
          name: "highlightTitle",
          type: "string",
          title: "Highlight title",
        }),
        defineField({
          name: "highlightBody",
          type: "text",
          title: "Highlight body",
        }),
        imageField("highlightImage", "Highlight image"),
      ],
    }),
    defineField({
      name: "contact",
      title: "Contact Page",
      type: "object",
      fields: [
        defineField({ name: "heroTitle", type: "string", title: "Hero title" }),
        defineField({
          name: "heroSubtitle",
          type: "text",
          title: "Hero subtitle",
        }),
        defineField({
          name: "heroVideo",
          type: "string",
          title: "Hero video (path or URL)",
        }),
      ],
    }),
    defineField({
      name: "education",
      title: "Education Page",
      type: "object",
      fields: [
        defineField({ name: "heroTitle", type: "string", title: "Hero title" }),
        defineField({
          name: "heroSubtitle",
          type: "text",
          title: "Hero subtitle",
        }),
        defineField({
          name: "heroVideo",
          type: "string",
          title: "Hero video (path or URL)",
        }),
        defineField({
          name: "overview",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "description",
              type: "text",
              title: "Description",
            }),
            defineField({
              name: "items",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
        }),
        defineField({
          name: "benefits",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "items",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
        }),
        defineField({
          name: "training",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "items",
              type: "array",
              of: [{ type: "string" }],
            }),
            linkField("cta", "CTA"),
          ],
        }),
        defineField({
          name: "callout",
          type: "object",
          fields: [
            defineField({
              name: "highlight",
              type: "string",
              title: "Highlight text",
            }),
            defineField({
              name: "body",
              type: "text",
              title: "Body text",
            }),
          ],
        }),
        defineField({
          name: "rightBullets",
          type: "array",
          of: [{ type: "string" }],
        }),
      ],
    }),
    defineField({
      name: "insights",
      title: "Insights Page",
      type: "object",
      fields: [
        defineField({ name: "heroTitle", type: "string", title: "Hero title" }),
        defineField({
          name: "heroSubtitle",
          type: "text",
          title: "Hero subtitle",
        }),
        defineField({
          name: "heroVideo",
          type: "string",
          title: "Hero video (path or URL)",
        }),
        defineField({
          name: "overview",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "description",
              type: "text",
              title: "Description",
            }),
            defineField({
              name: "items",
              type: "array",
              of: [{ type: "string" }],
            }),
            linkField("cta", "CTA"),
          ],
        }),
        defineField({
          name: "beforeCampaign",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "items",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
        }),
        defineField({
          name: "duringCampaign",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "items",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
        }),
        defineField({
          name: "afterCampaign",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({
              name: "items",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
        }),
        defineField({
          name: "rightBullets",
          type: "array",
          of: [{ type: "string" }],
        }),
        linkField("cta", "Primary CTA"),
      ],
    }),
  ],
});
