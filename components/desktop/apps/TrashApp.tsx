import { Recycle, Sparkles } from "lucide-react";

export default function TrashApp() {
  return (
    <div className="trash-app app-content">
      <div className="trash-illustration"><Recycle size={46} strokeWidth={1.2} /><Sparkles size={16} /></div>
      <h2>Nothing in the Trash</h2>
      <p>All the project ideas have been kept. For now.</p>
    </div>
  );
}
