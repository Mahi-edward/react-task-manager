export default function Header({ title }) {
  return <h1>{title || "My Task Manager"}</h1>;
}

/**
 // Features 
 * 1. Render the title what we passed.
 * 2. Render default title when title not passed.
 * 
 */
