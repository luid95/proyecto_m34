import reducer from "../features/posts/postsSlice";

describe("postsSlice", () => {
  it("debería tener estado inicial correcto", () => {
    const initialState = reducer(undefined, { type: "@@INIT" });
    expect(initialState.items).toEqual([]); // ← items, no posts
    expect(initialState.status).toBe("idle");
    expect(initialState.selected).toBeNull();
    expect(initialState.error).toBeNull();
  });
});
