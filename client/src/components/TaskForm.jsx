import { useState } from "react";

// TODO (Step 4): a controlled input + an "Add" button.
// - Call onAdd(title) on submit (remember e.preventDefault())
// - Block empty titles and clear the input after adding
export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  return <form>TODO</form>;
}
