CREATE TYPE "public"."customer_status" AS ENUM('Potansiyel', 'Görüşülüyor', 'Aktif', 'Pasif');--> statement-breakpoint
CREATE TABLE "customers" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(120) NOT NULL,
	"company" varchar(120) NOT NULL,
	"email" varchar(160) NOT NULL,
	"phone" varchar(30) NOT NULL,
	"status" "customer_status" DEFAULT 'Potansiyel' NOT NULL,
	"notes" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
