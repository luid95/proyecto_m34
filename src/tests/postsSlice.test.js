import reducer, { fetchPosts } from "../features/posts/postsSlice";

describe("postsSlice", () => {
  it("debería tener estado inicial correcto", () => {
    const initialState = reducer(undefined, { type: "@@INIT" });
    expect(initialState.items).toEqual([]); // Cambiado de posts → items
    expect(initialState.status).toBe("idle");
  });
});
