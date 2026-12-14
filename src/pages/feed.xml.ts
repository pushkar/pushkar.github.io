import type { APIRoute } from 'astro';

// The existing blog has no entries. Keep its Atom subscription URL available.
export const GET: APIRoute = ({ site }) => new Response(`<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <title>Pushkar Kolhe</title>
  <link rel="self" href="${new URL('/feed.xml', site)}" />
  <link rel="alternate" href="${site}" />
  <updated>${new Date().toISOString()}</updated>
  <id>http://www.pushkar.name/</id>
  <author>
    <name>Pushkar Kolhe</name>
    <uri>${site}</uri>
    <email>pushkar@cc.gatech.edu</email>
  </author>
</feed>`, { headers: { 'Content-Type': 'application/atom+xml' } });
