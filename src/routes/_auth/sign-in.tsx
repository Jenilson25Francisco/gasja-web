import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/sign-in")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<main className="flex items-center h-screen min-h-screen">
			<div className="w-[60%] h-screen bg-[url(/cover.png)] bg-cover bg-center bg-no-repeat overflow-hidden">
				<div className="flex p-12 space-y-12 flex-1 items-start flex-col h-screen bg-linear-to-t/hsl from-black/55 to-black/75">
					<div className="flex items-center gap-3">
						<div className="w-16 h-16 rounded-full bg-white overflow-hidden flex items-center justify-center">
							<img
								src="/logo.png"
								alt="Logo"
								className="object-cover w-full h-full object-center"
							/>
						</div>
						<div>
							<p className="font-bold text-2xl">Gásja</p>
							<span className="text-xs text-secondary-foreground/70">
								Platafoma de gestão de postos e produtos
							</span>
						</div>
					</div>

					<div className="w-full">
						<h1 className="font-extrabold text-3xl/relaxed">
							Deixe o seu posto de venda de gás mais <br /> fácil de encontrar
						</h1>
					</div>
				</div>
			</div>
			<div className="flex flex-1 p-12 items-center justify-center">
				Ola formulario
			</div>
		</main>
	);
}
