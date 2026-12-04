const assert = require("assert");
const { markdownToHtml } = require("./converter");

const sample = "# Hello World\n\n**Welcome** to my website.\n\nThis is `JavaScript`.\n\n[Google](https://google.com)";
assert.strictEqual(
  markdownToHtml(sample),
  '<h1>Hello World</h1>\n<p><strong>Welcome</strong> to my website.</p>\n<p>This is <code>JavaScript</code>.</p>\n<p><a href="https://google.com">Google</a></p>'
);
assert.strictEqual(markdownToHtml("## Two\n### Three"), "<h2>Two</h2>\n<h3>Three</h3>");
assert.strictEqual(markdownToHtml("*a* and _b_"), "<p><em>a</em> and <em>b</em></p>");
assert.strictEqual(markdownToHtml("`**x**`"), "<p><code>**x**</code></p>");
assert.strictEqual(markdownToHtml("<script>alert(1)</script>"), "<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>");
assert.ok(!markdownToHtml('[x](https://a.com"onmouseover="alert(1))').includes('" onmouseover'));
assert.ok(!markdownToHtml("[x](javascript:alert(1))").includes("<a "));
assert.strictEqual(markdownToHtml("# Hello World", { addHeadingIds: true }), '<h1 id="hello-world">Hello World</h1>');
assert.ok(markdownToHtml("[G](https://g.com)", { addNoopener: true }).includes('rel="noopener noreferrer"'));
assert.strictEqual(markdownToHtml("Hi 😀 there", { removeEmojis: true }), "<p>Hi there</p>");

console.log("All tests passed");
