import {ArgumentError} from "../error/argument-error";
import {ItemNotFoundError} from "../error/item-not-found-error";
import {User} from "../model/user";
import {UserDetails} from "../model/user-details";
import data from "../users.json";

export class UserController {
  private _dataStore: UserDetails[];

  constructor() {
    this._dataStore = [];
    try {
      this._dataStore.push(...data);
    } catch (e) {
      console.error("Failed to load data from <users.json>");
    }
  }

  /**
   * Returns a summary list of all users in the data store.
   * Each entry contains only id, first_name, and last_name —
   * sensitive/heavy fields such as email and favourites are intentionally omitted.
   *
   * @returns An array of User objects (never null; returns empty array if data store is empty).
   */
  public getUsers(): User[] {
    return this._dataStore.map(
      ({id, last_name, first_name}) => ({id, last_name, first_name}) as User,
    );
  }

  /**
   * Returns the full details of a single user matching the given userId.
   *
   * @param userId - The Id string of the user to look up.
   * @returns The matching UserDetails object (includes id, first_name, last_name, email, favourites).
   * @throws ArgumentError if userId is null, undefined, or blank (empty/whitespace-only string).
   * @throws ItemNotFoundError if no user with the given UUID exists in the data store.
   */
  public getUserById(userId: string): UserDetails {
    // reject null/undefined/blank userId
    if (!userId?.trim()) {
      throw new ArgumentError(
        "userId",
        userId,
        "Argument userId must not be null or blank",
      );
    }

    // load user from in-memory dataset
    const user: UserDetails = this._dataStore.find(
      (usr) => userId === usr.id,
    ) as UserDetails;

    // no matching user exists — throw a domain-specific error
    if (!user) {
      throw new ItemNotFoundError("can not find user by current id");
    }
    return user;
  }
}
