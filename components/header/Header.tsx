import HeaderTopBar from "./HeaderTopBar";
import HeaderNavigation from "./HeaderNavigation";

export default function Header() {
  return (
    <header className="sticky top-0 z-[9999999999] bg-white shadow-sm">
      {/* Header top area */}
      <HeaderTopBar />

      {/* Header nav area */}
      <HeaderNavigation />
    </header>
  );
}
