import "dotenv/config";
const url = new URL(process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL!);
url.pathname = "/hoangyen_test";
process.env.DATABASE_URL = url.toString();
