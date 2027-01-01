// Tiny blurred previews for the large raster artwork in static/img/.
// Generated with Pillow (32px wide, WebP q35) and inlined as data URIs so the
// placeholder paints with the HTML/CSS before the full-size image arrives.
// Regenerate when you replace an image:
//   python3 scripts/gen_lqip.py
const placeholders: Record<string, string> = {
	"/img/footer-scene.png": "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAADwAwCdASogAAsAPwFqrk8rJiQiMAgBYCAJYgCdAywYYJnsGvIhlYeYAP6hL+nXFiJCUYixr/IE+veGw9sPcxazVUlyA1w4bfAkzAanHfUG4+HoEzgYmBZgH6sgARAHh/7d3PxdplYoPsvW5WwcrHdDfaxK79zLF41ImlIIk7Z/+tKYHNH6R+fTrTklWfA8DrefR/t6CdxyC7ayk71MHStQl5w9AEL6FY4iO6gAAAA=",
	"/img/hero-days.png": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAAAQBQCdASogAAsAPwForE6rJaQiMAgBYCAJaACdMoBOAhANYgctBrf3yfGcNdFKSEIAAPaYD/xccgtudcRNlMGhz5IkqxhjeDGmGG1zvn3aUP0+5fF5t+pnYq/Qfu7hF2mYiBBru6vDBpokfqfCpnNnVSs3GNsNqIek+cv5d7WGZszQKZo2AAbHzlpW/8mGMJAGcoo5NsWsV8WdIMQNJCoXaMFoXOW/DxBy+lWeVaAAAA==",
	"/img/hobbab-emblem.png": "data:image/webp;base64,UklGRt4AAABXRUJQVlA4INIAAAAQBgCdASoYABgAPwFyrlKrJqQiqAqpYCAJbACdMoR1Z4I8AKgD3sDYb+LB0U4tjfAMi15l8Ct2CWAAmhsZfZN7CJBH4Yds2q/VoppSCtc4K//1xtznXgz0jptnWZs0Vf6538Hmj40Tf89m9KL1fxa3/SHqDUgMELaq2QNdpQyNX32evO6etFf9JyaWBkhmj1kc9GcK55J1n4NhXuqWlo1GN1VNcAL9yVg2JUfaXTbtupFeVkJ5HhNOv/UvkgraCcFcaIyCAvStIVpujev42tJdYAA=",
};

/** Data-URI preview for an asset path, if one exists. */
export function lqipFor(src: string): string | undefined {
	return placeholders[src];
}

/**
 * Inline style that paints the tiny preview behind an <img>. The full image
 * covers it as soon as it decodes; no extra request and no JS required.
 */
export function lqipStyle(src: string, position = 'center'): string {
	const uri = lqipFor(src);
	if (!uri) return '';
	return `background-image:url("${uri}");background-size:cover;background-position:${position};`;
}
