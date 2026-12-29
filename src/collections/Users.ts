import type { CollectionConfig } from "payload";
import { adminFieldAccess, authenticated, isAuthenticated } from "@/access";

/**
 * Admin login *and* the post-author identity. Public site copy (slogan, hero,
 * socials) lives in src/content/site.json instead.
 */
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "title"],
    group: "Settings",
  },
  access: {
    // Not public: this is an auth collection, so `read: anyone` would expose
    // every editor's login email and roles on /api/users. The frontend never
    // needs it.
    read: authenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
    admin: isAuthenticated,
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "title",
      type: "text",
      admin: { description: 'Job title shown on the author card, e.g. "Software Engineer".' },
    },
    { name: "avatar", type: "upload", relationTo: "media" },
    { name: "bio", type: "textarea" },
    {
      name: "roles",
      type: "select",
      hasMany: true,
      defaultValue: ["admin"],
      access: { update: adminFieldAccess },
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
      ],
    },
  ],
};
