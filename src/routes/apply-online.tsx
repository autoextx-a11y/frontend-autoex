import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/apply-online")({
  component: ApplyOnlinePage,
});

function ApplyOnlinePage() {
  return (
    <main className="container-site py-8">
      <h1 className="mb-6 text-center font-display text-2xl font-bold uppercase">Apply Online</h1>

      <div className="w-full overflow-hidden">
        <iframe
          title="AutoEx Online Credit Application"
          src="https://dwssecuredforms.dealercenter.net/CreditApplication/index/27952391?themecolor=8C8C8C&formtype=l&frameId=dws_frame_0&standalone=true"
          className="block w-full border-0"
          style={{ height: "1093px" }}
          scrolling="auto"
          frameBorder={0}
        />
      </div>
    </main>
  );
}
