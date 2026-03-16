// header.tsx — The top bar of the app.
// This is a "server component" by default in Next.js, meaning
// it renders on the server and sends HTML to the browser.
// No interactivity needed here, so no "use client" directive.

export function Header() {
  return (
    <header className="border-b bg-background sticky top-0 z-10">
      <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight">Habitron</h1>
        <p className="text-sm text-muted-foreground">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
          })}
        </p>
      </div>
    </header>
  );
}
