CREATE TABLE "books" (
	"id" serial PRIMARY KEY NOT NULL,
	"titre" text NOT NULL,
	"auteur" text NOT NULL,
	"resume_notes" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
DROP TABLE "tasks" CASCADE;