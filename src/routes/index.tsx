import { createFileRoute } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div className="p-8">
			<h1 className="text-4xl font-bold">Jenilson Francisco</h1>
			<Button className="cursor-pointer">Clicar-me</Button>
		</div>
	);
}
