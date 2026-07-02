CREATE TABLE "todos" (
	"id" text PRIMARY KEY NOT NULL,
	"text" text NOT NULL,
	"has_high_priority" boolean DEFAULT false NOT NULL,
	"completed" boolean DEFAULT false NOT NULL
);
