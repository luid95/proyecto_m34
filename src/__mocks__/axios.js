export default {
  get: jest.fn(() => Promise.resolve({ data: [] })),
  create: () => ({
    get: jest.fn(() => Promise.resolve({ data: [] })),
  }),
};
