// Thrown when a method receives an argument that fails validation.
// Extends the built-in Error so it can be caught and identified via instanceof.
export class ArgumentError extends Error {
  public readonly argName: string;
  public readonly argValue: any;

  constructor(argName: string, argValue: any, errMessage: string) {
    super(errMessage);
    this.argName = argName;
    this.argValue = argValue;
  }
}
