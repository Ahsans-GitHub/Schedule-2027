import { createFileRoute } from "@tanstack/react-router";
import { LetterApp } from "@/components/letter/app";

export const Route = createFileRoute("/")({ component: LetterApp });
