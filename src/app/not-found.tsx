import { ButtonLink } from "@/components/ui";
export default function NotFound() {
  return (
    <div className="container section not-found">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>The page may have moved.</p>
      <ButtonLink href="/" primary>
        Back to home
      </ButtonLink>
    </div>
  );
}
