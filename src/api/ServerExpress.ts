import "reflect-metadata";
import express, { NextFunction, Request, Response } from "express";
import path from "path";
import { ValidateError } from "tsoa";
import { RegisterRoutes } from "./routes";
import { HTTP_RESPONSES } from "../utils/HTTP_RESPONSE";
import { InitSwagger } from "./swagger";
import morgan from "morgan";
import UserService from "./services/UserService";
import SpinalApiMiddleware from "./middleware/SpinalApiMiddleware";

export async function runExpressServer(port?: number | string): Promise<{ app: express.Application; server: any }> {
	const app = express();

	await UserService.getInstance().initialize();
	app.set("query parser", "extended"); // Express 5 default is "simple": keep nested query objects as in Express 4
	app.use(express.json());
	app.use(express.urlencoded({ extended: false }));
	app.use((req: Request, _res: Response, next: NextFunction) => {
		if (req.body === undefined) req.body = {}; // Express 5 leaves req.body undefined when there is no body
		next();
	});
	app.use(morgan("dev")); // Add morgan middleware for logging
	app.use(SpinalApiMiddleware.checkMonitoringToken);

	InitSwagger(app);

	RegisterRoutes(app);

	app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
		if (res.headersSent) {
			console.error(err);
			return;
		}

		if (err instanceof ValidateError) {
			res.status(HTTP_RESPONSES.BAD_REQUEST.code).json({
				message: "Validation Failed",
				details: err?.fields,
			});
			return;
		}

		if (err instanceof Error) {
			res.status(HTTP_RESPONSES.INTERNAL_SERVER_ERROR.code).json({ message: "Internal Server Error", details: err.message });
			return;
		}

		next();
	});

	app.use((_req: Request, res: Response) => {
		res.status(HTTP_RESPONSES.NOT_FOUND.code).json({ error: "Route not found." });
	});

	const PORT = port || 3000;

	const server = app.listen(PORT, () => console.log(`Express server started on port ${PORT}`));

	return { app, server };
}

export default runExpressServer;
