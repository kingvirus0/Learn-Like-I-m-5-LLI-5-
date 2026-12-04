import React from "react";

export function AppearanceButton() {
  return (
    <button onClick={() => alert("Appearance")} className="mb-4">Appearance</button>
  );
}

export function AppearancePanel() {
  const [open, setOpen] = React.useState(false);
  const [theme, setTheme] = React.useState("light");

  return (
    <div>
      <button onClick={() => setOpen(true)} className="mb-4">Appearance</button>
      {open && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur">
          <div className="fixed right-0 top-0 h-screen w-64 bg-white p-6">
            <h3 className="font-bold mb-4">Theme</h3>
            <button onClick={() => setTheme("light")} className="mb-2">Light</button>
            <button onClick={() => setTheme("dark")} className="mb-2">Dark</button>
            <button onClick={() => setTheme("adire")} className="mb-2">Adire</button>
            <button onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
