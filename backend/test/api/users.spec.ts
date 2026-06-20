import {Express} from "express";
import request from "supertest";
import {App} from "../../src/app";
import {User} from "../../src/model/user";
import {UserDetails} from "../../src/model/user-details";

// A known-good userId taken from the first entry of users.json
const EXISTING_USER_ID = "48fb5822-7b3f-4afd-afae-840300fbb7e9";
// A valid UUID format that does not match any user in the data store
const NON_EXISTENT_USER_ID = "00000000-0000-0000-0000-000000000000";

let app: Express;

beforeAll(() => {
  app = new App().express;
});

// Test Cases for GET /users

describe("GET /users", () => {
  it("should return HTTP 200", async () => {
    const response = await request(app).get("/users");

    expect(response.status).toEqual(200);
  });

  it("should return an array", async () => {
    const response = await request(app).get("/users");

    expect(Array.isArray(response.body)).toBe(true);
  });

  it("should return a non-empty array when data is available", async () => {
    const response = await request(app).get("/users");

    expect(response.body.length).toBeGreaterThan(0);
  });

  it("should include id, first_name, and last_name on each item", async () => {
    const response = await request(app).get("/users");
    const firstUser = response.body[0] as User;

    expect(firstUser.id).toBeDefined();
    expect(firstUser.first_name).toBeDefined();
    expect(firstUser.last_name).toBeDefined();
  });

  it("should NOT expose email or favourites (data is intentionally stripped)", async () => {
    const response = await request(app).get("/users");
    const firstUser = response.body[0] as any;

    expect(firstUser.email).toBeUndefined();
    expect(firstUser.favourites).toBeUndefined();
  });
});

// Test Cases for GET /user/:userId

describe("GET /user/:userId", () => {
  // ── Happy path ──

  it("should return HTTP 200 for an existing userId", async () => {
    const response = await request(app).get(`/user/${EXISTING_USER_ID}`);

    expect(response.status).toEqual(200);
  });

  it("should return the full UserDetails for an existing userId", async () => {
    const response = await request(app).get(`/user/${EXISTING_USER_ID}`);
    const user = response.body as UserDetails;

    // All UserDetails fields must be present
    expect(user.id).toEqual(EXISTING_USER_ID);
    expect(user.first_name).toBeDefined();
    expect(user.last_name).toBeDefined();
    expect(user.email).toBeDefined();
    expect(Array.isArray(user.favourites)).toBe(true);
  });

  // ── Not-found cases (404) ──

  it("should return HTTP 404 when the userId does not exist in the data store", async () => {
    const response = await request(app).get(`/user/${NON_EXISTENT_USER_ID}`);

    expect(response.status).toEqual(404);
  });

  it("should return a JSON body with error and message fields on 404", async () => {
    const response = await request(app).get(`/user/${NON_EXISTENT_USER_ID}`);

    expect(response.body.error).toBeDefined();
    expect(response.body.message).toBeDefined();
  });

  it("should return HTTP 404 for a non-UUID string that matches no user", async () => {
    // A non-empty but nonsense value — not blank, so no ArgumentError, just not found
    const response = await request(app).get("/user/not-a-valid-uuid");

    expect(response.status).toEqual(404);
  });

  // ── Invalid argument cases (400) ──

  it("should return HTTP 400 when userId is a blank string (whitespace only)", async () => {
    // Express matches the route with %20%20 (URL-encoded spaces), which decodes to whitespace
    const response = await request(app).get("/user/%20%20");

    expect(response.status).toEqual(400);
  });

  it("should return a JSON body with error and message fields on 400", async () => {
    const response = await request(app).get("/user/%20%20");

    expect(response.body.error).toBeDefined();
    expect(response.body.message).toBeDefined();
  });
});
