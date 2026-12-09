const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "127.0.0.1";
const PUBLIC_DIR = path.join(__dirname, "public");
const JAR_FILENAME = "pulseclient-1.2.0.jar";
const JAR_PATH = path.join(PUBLIC_DIR, "downloads", JAR_FILENAME);

const MIME_TYPES = {
	".html": "text/html; charset=utf-8",
	".css": "text/css; charset=utf-8",
	".js": "application/javascript; charset=utf-8",
	".json": "application/json; charset=utf-8",
	".png": "image/png",
	".svg": "image/svg+xml",
	".ico": "image/x-icon",
	".jar": "application/java-archive",
	".txt": "text/plain; charset=utf-8",
};

function sendJson(res, status, data) {
	const body = JSON.stringify(data, null, 2);
	res.writeHead(status, {
		"Content-Type": "application/json; charset=utf-8",
		"Content-Length": Buffer.byteLength(body),
		"Cache-Control": "no-store",
	});
	res.end(body);
}

function getBuildInfo() {
	let jarSizeBytes = null;
	if (fs.existsSync(JAR_PATH)) {
		jarSizeBytes = fs.statSync(JAR_PATH).size;
	}
	return {
		name: "Pulse Client",
		version: "1.2.0",
		minecraft: "1.21.11",
		designedFor: "Minecraft 1.21.11 (Fabric)",
		loader: "Fabric >=0.18.1",
		java: ">=21",
		license: "MIT",
		moduleCount: 42,
		jarFile: JAR_FILENAME,
		jarSizeBytes,
	};
}

const server = http.createServer((req, res) => {
	const method = req.method || "GET";
	if (method !== "GET" && method !== "HEAD") {
		sendJson(res, 405, { error: "Method not allowed" });
		return;
	}

	const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);

	if (urlPath === "/api/info") {
		sendJson(res, 200, getBuildInfo());
		return;
	}

	if (urlPath === "/download" || urlPath === `/download/${JAR_FILENAME}`) {
		if (!fs.existsSync(JAR_PATH)) {
			sendJson(res, 404, { error: "Mod JAR not found" });
			return;
		}
		const stat = fs.statSync(JAR_PATH);
		res.writeHead(200, {
			"Content-Type": "application/java-archive",
			"Content-Length": stat.size,
			"Content-Disposition": `attachment; filename="${JAR_FILENAME}"`,
		});
		if (method === "HEAD") {
			res.end();
			return;
		}
		fs.createReadStream(JAR_PATH).pipe(res);
		return;
	}

	const relativePath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
	const resolvedPath = path.resolve(PUBLIC_DIR, relativePath);

	if (!resolvedPath.startsWith(PUBLIC_DIR + path.sep) && resolvedPath !== PUBLIC_DIR) {
		sendJson(res, 403, { error: "Forbidden" });
		return;
	}

	let targetFile = resolvedPath;
	if (fs.existsSync(targetFile) && fs.statSync(targetFile).isDirectory()) {
		targetFile = path.join(targetFile, "index.html");
	}

	if (!fs.existsSync(targetFile) || !fs.statSync(targetFile).isFile()) {
		sendJson(res, 404, { error: "Not found" });
		return;
	}

	const ext = path.extname(targetFile).toLowerCase();
	const contentType = MIME_TYPES[ext] || "application/octet-stream";
	const stat = fs.statSync(targetFile);

	res.writeHead(200, {
		"Content-Type": contentType,
		"Content-Length": stat.size,
		"Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=300",
	});

	if (method === "HEAD") {
		res.end();
		return;
	}
	fs.createReadStream(targetFile).pipe(res);
});

server.listen(PORT, HOST, () => {
	console.log(`Pulse Client v1.2.0 (MC 1.21.11) localhost server running at http://localhost:${PORT}`);
});
