import cors from "cors";
import express, {Express, NextFunction, Request, Response} from "express";
import {UserController} from "./controller/user-controller";
import {User} from "./model/user";
import {UserDetails} from "./model/user-details";
import {errorHandler} from "./error-handler";

export class App {
  public readonly express: Express;

  private readonly userController: UserController;

  constructor() {
    this.userController = new UserController();

    this.express = express();
    this.express.use(cors());
    this.addRoutes();
    // Register the global error handler after all routes so it catches errors forwarded via next(e)
    this.express.use(errorHandler);
  }

  private addRoutes(): void {
    // GET /users — returns a list of all users (id, first_name, last_name only)
    this.express.get(
      "/users",
      (_request: Request, response: Response, next: NextFunction) => {
        try {
          const users: User[] = this.userController.getUsers();
          response.status(200).send(users);
        } catch (e) {
          next(e);
        }
      },
    );
    // GET /user/:userId — returns full details for a single user by their Id
    this.express.get(
      "/user/:userId",
      (request: Request, response: Response, next: NextFunction) => {
        try {
          const userId = request.params.userId;
          const user: UserDetails = this.userController.getUserById(userId);
          response.status(200).send(user);
        } catch (e) {
          next(e);
        }
      },
    );
  }
}
