// Thrown when a requested resource cannot be found
// Maps to HTTP 404 in the global error handler.
export class ItemNotFoundError extends Error {
  constructor(errMessage: string) {
    super(errMessage);
  }
}
