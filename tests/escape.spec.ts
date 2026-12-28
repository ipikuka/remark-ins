import { describe, it, expect } from "vitest";
import dedent from "dedent";

import { process } from "./util/index.js";

describe("escaping with a double backslash", () => {
  // "dedent" keeps the backslashes, so the inputs are as they are written in an editor

  // ******************************************
  it("needs exactly two backslashes, since markdown removes a single one", async () => {
    const input = dedent`
      C\++, x++

      C\\++, x++
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>C<ins class="remark-ins">, x</ins></p>
      <p>C++, x++</p>
      "
    `);
  });

  // ******************************************
  it("works in an inserted text, and for the empty ones", async () => {
    const input = dedent`
      ++text\\++ text++

      \\++++
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p><ins class="remark-ins">text++ text</ins></p>
      <p>++++</p>
      "
    `);
  });

  // ******************************************
  it("works if there is another phrasing content between", async () => {
    const input = dedent`
      a\\++b **bold** c++d

      a++b **bold** c\\++d

      ++a\\++b **bold** c++
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>a++b <strong>bold</strong> c++d</p>
      <p>a++b <strong>bold</strong> c++d</p>
      <p><ins class="remark-ins">a++b <strong>bold</strong> c</ins></p>
      "
    `);
  });
});
