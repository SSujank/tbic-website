// Owner: Yaduraj. Basic version so the app runs - restyle to match the prototype.
export default function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container small">
        © {new Date().getFullYear()} The Brain Injury Community Inc.
      </div>
    </footer>
  );
}
